import { DeckCardEntry, RetroFormatData } from "@/types/content";
import { FORMAT_1209_EXTRA_DECKS } from "@/data/format1209-extra";
import { FORMAT_1209_MORE_DECKS } from "@/data/format1209-more";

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

const PLACEMENT_TOP8 = {
  jp: "ベスト8",
  en: "Top 8",
  ch: "8强",
  kr: "8강",
  es: "Top 8",
};

const PLACEMENT_TOP16 = {
  jp: "TOP16入賞",
  en: "Top 16",
  ch: "16强",
  kr: "16강",
  es: "Top 16",
};

const PLACEMENT_TOP32 = {
  jp: "TOP32入賞",
  en: "Top 32",
  ch: "32强",
  kr: "32강",
  es: "Top 32",
};

export const FORMAT_1209: RetroFormatData = {
  id: "1209",
  effectiveDate: {
    jp: "2012年9月1日〜2013年2月28日（OCG 1209環境 / 熱波亭・グリモCS実績レシピ掲載）",
    en: "September 1, 2012 – February 28, 2013 (OCG 1209 · Real Neppatei & Grimoire CS Lists)",
    ch: "2012年9月1日～2013年2月28日（OCG 1209环境 · 热波亭 & Grimoire CS 实战上位卡表）",
    kr: "2012년 9월 1일 ~ 2013년 2월 28일 (OCG 1209 환경 · 열파정·그리모 CS 실전 입상 레시피)",
    es: "1 de septiembre de 2012 – 28 de febrero de 2013 (OCG 1209 · Listas Reales Neppatei y Grimoire CS)",
  },
  title: {
    jp: "1209環境（2012年9月）実戦優勝〜ベスト8デッキ・環境考察",
    en: "1209 Format (September 2012 OCG) Winning & Top Cut Decks + Meta Analysis",
    ch: "1209环境（2012年9月表）实战冠军～八强上位卡组与深度考察",
    kr: "1209 환경 (2012년 9월) 실전 우승~상위 입상 덱 레시피 · 환경 고찰",
    es: "Formato 1209 (Septiembre 2012 OCG): Decks Campeones y Top Cut + Análisis",
  },
  subtitle: {
    jp: "熱波亭・グリモCSの実際の優勝・準優勝・ベスト4構築を完全収録 — 現代1209ゲートボール徹底攻略",
    en: "Verified 1st Place, 2nd Place & Top 4 Tournament Lists from Neppatei & Grimoire CS",
    ch: "完整收录热波亭与Grimoire CS实战冠亚军及四强构筑 — 当代1209复古环境最前线攻略",
    kr: "열파정·그리모 CS 실전 우승·준우승·4강 덱 레시피 완전 수록 — 현대 1209 게이트볼 공략",
    es: "Listas reales verificadas de 1.º, 2.º y Top 4 en Neppatei y Grimoire CS",
  },
  heroDescription: {
    jp: "《大嵐》が制限復帰し、エクシーズ召喚が完全に成熟した2012年9月環境。熱波亭3度優勝の「純海皇水精鱗」、グリモCS優勝の「白インフェルニティ」、熱波亭優勝の「天璣型ゼンマイ」、さらにセイクリッド・ヴェルズ・4軸炎星まで、実在する大会優勝〜ベスト4の11構築（メイン・EX・サイド完全版）を徹底解説します。",
    en: "With Heavy Storm back at 1 and Rank 3–7 Xyz at full stride, September 2012 OCG is one of the deepest retro formats ever. Explore 11 verified winning & Top 4 tournament decklists from Neppatei and Grimoire CS (Pure Mermail, Wind-Up, White Infernity, Constellar, Evilswarm, and 4-Axis Fire Fist).",
    ch: "大岚回归限制、超量卡池全面成熟的2012年9月环境。本页完整收录热波亭三冠王「纯海皇水精鳞」、Grimoire CS冠军「白永火」、热波亭冠军「天玑发条」以及星圣、入魔、4轴炎星等11套实战冠亚四强完整卡表。",
    kr: "태풍 제한 복귀와 엑시즈 전성기가 맞물린 2012년 9월 환경. 열파정 3회 우승 '순수 해황 머메일', 그리모 CS 우승 '백 인페르니티', 열파정 우승 '태엽', 세이크리드·벨즈·4축 염성의 실제 대회 입상 11개 레시피를 완벽 분석합니다.",
    es: "Con Tormenta Fuerte de vuelta a 1 y los Xyz en su apogeo, 1209 es uno de los formatos retro más ricos. Explora 11 listas reales campeonas y Top 4 de Neppatei y Grimoire CS con Main, Extra y Side completos.",
  },
  metaHighlights: {
    jp: [
      "現代1209ゲートボールでは、事故を減らした40枚「純海皇水精鱗」や「セイクリッド」「ヴェルズ」「4軸炎星」が大会上位の常連",
      "《炎舞－「天璣」》の汎用性が極めて高く、4軸炎星だけでなくセイクリッドやゼンマイの優勝構築にも3枚採用",
      "《ヴェルズ・オピオン》《セイクリッド・プレアデス》《No.16 色の支配者ショック・ルーラー》の三つ巴が環境の軸",
      "《大嵐》制限に加え《サイクロン》×3・《ナイト・ショット》×2〜3による激しいバック除去合戦が特徴",
    ],
    en: [
      "Modern 1209 CS results are led by streamlined 40-card Pure Mermail, Constellar, Evilswarm, 4-Axis Fire Fist, Wind-Up, and Infernity",
      "Fire Formation - Tenki (×3) fuels not only Fire Fist, but also winning Constellar (Kaus/Bear) and Wind-Up (Rabbit/Bear) lists",
      "Ophion, Pleiades, and Shock Master form the defining Xyz boss triangle of the format",
      "Heavy Storm at 1 plus 3 MST and 2–3 Night Beam make backrow discipline essential",
    ],
    ch: [
      "现代1209实战上位以精简40张纯海皇水精鳞、星圣、入魔、4轴炎星、发条与白永火为主流",
      "炎舞-「天玑」×3泛用度极高，不仅服务炎星，也广泛用于星圣与发条冠军构筑",
      "入魔龙祖奥菲翁、星圣昂星团与色之支配者构成三大核心超量压制体系",
      "大岚限1配合3旋风+2~3夜摄让后场攻防节奏极快",
    ],
    kr: [
      "현대 1209 대회는 40장 순수 해황 머메일·세이크리드·벨즈·4축 염성·태엽·백 인페르니티가 상위권 주도",
      "《염무-「천기」》×3이 염성뿐 아니라 세이크리드·태엽 우승 구축에서도 핵심 엔진으로 활약",
      "오피온·프레아데스·쇼크 마스터의 3강 엑시즈 구도가 환경의 중심",
      "태풍 제한 + 싸이크론 3 + 나이트 샷 2~3장의 치열한 후열 제거전이 특징",
    ],
    es: [
      "El 1209 actual está liderado por Pure Mermail (40 cartas), Constellar, Evilswarm, Fire Fist 4-Axis, Wind-Up e Infernity",
      "Formación de Fuego - Tenki (×3) impulsa no solo a Fire Fist, sino también a listas campeonas de Constellar y Wind-Up",
      "Ofión, Pléyades y Amo del Choque forman el triángulo Xyz que define el formato",
      "Tormenta Fuerte + 3 Tifón y 2–3 Rayo Nocturno exigen máxima disciplina con trampas",
    ],
  },
  banlistNotes: {
    forbidden: [
      { jp: "氷結界の龍 ブリューナク", en: "Brionac, Dragon of the Ice Barrier", ch: "冰结界之龙 光枪龙" },
      { jp: "混沌帝龍－終焉の使者－", en: "Chaos Emperor Dragon - Envoy of the End", ch: "混沌帝龍－終焉の使者－" },
      { jp: "サイバーポッド", en: "Cyber Jar", ch: "サイバーポッド" },
      { jp: "デビル・フランケン", en: "Cyber-Stein", ch: "デビル・フランケン" },
      { jp: "混沌の黒魔術師", en: "Dark Magician of Chaos", ch: "混沌の黒魔術師" },
      { jp: "ダーク・ダイブ・ボンバー", en: "Dark Strike Fighter", ch: "ダーク・ダイブ・ボンバー" },
      { jp: "Ｄ－ＨＥＲＯ ディスクガイ", en: "Destiny HERO - Disk Commander", ch: "Ｄ－ＨＥＲＯ ディスクガイ" },
      { jp: "ファイバーポッド", en: "Fiber Jar", ch: "ファイバーポッド" },
      { jp: "フィッシュボーグ－ガンナー", en: "Fishborg Blaster", ch: "フィッシュボーグ－ガンナー" },
      { jp: "グローアップ・バルブ", en: "Glow-Up Bulb", ch: "成长的鳞茎" },
      { jp: "ゴヨウ・ガーディアン", en: "Goyo Guardian", ch: "ゴヨウ・ガーディアン" },
      { jp: "魔導サイエンティスト", en: "Magical Scientist", ch: "魔導サイエンティスト" },
      { jp: "聖なる魔術師", en: "Magician of Faith", ch: "聖なる魔術師" },
      { jp: "処刑人－マキュラ", en: "Makyura the Destructor", ch: "処刑人－マキュラ" },
      { jp: "メンタルマスター", en: "Mind Master", ch: "メンタルマスター" },
      { jp: "レスキューキャット", en: "Rescue Cat", ch: "救援猫" },
      { jp: "キラー・スネーク", en: "Sinister Serpent", ch: "キラー・スネーク" },
      { jp: "イレカエル", en: "Substitoad", ch: "イレカエル" },
      { jp: "サウザンド・アイズ・サクリファイス", en: "Thousand-Eyes Restrict", ch: "サウザンド・アイズ・サクリファイス" },
      { jp: "同族感染ウィルス", en: "Tribe-Infecting Virus", ch: "同族感染ウィルス" },
      { jp: "氷結界の龍 トリシューラ", en: "Trishula, Dragon of the Ice Barrier", ch: "冰结界之龙 三叉龙" },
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
      { jp: "未来融合－フューチャー・フュージョン", en: "Future Fusion", ch: "未来融合" },
      { jp: "ハリケーン", en: "Giant Trunade", ch: "飓风" },
      { jp: "天使の施し", en: "Graceful Charity", ch: "天使の施し" },
      { jp: "ハーピィの羽根帚", en: "Harpie's Feather Duster", ch: "ハーピィの羽根帚" },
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
      { jp: "王宮の弾圧", en: "Royal Oppression", ch: "王宫的弹压" },
      { jp: "第六感", en: "Sixth Sense", ch: "第六感" },
      { jp: "刻の封印", en: "Time Seal", ch: "刻の封印" },
      { jp: "ダスト・シュート", en: "Trap Dustshoot", ch: "滑槽" },
    ],
    limited: [
      { jp: "カオス・ソルジャー－開闢の使者－", en: "Black Luster Soldier - Envoy of the Beginning", ch: "混沌战士 -开辟的使者-" },
      { jp: "ＢＦ－疾風のゲイル", en: "Blackwing - Gale the Whirlwind", ch: "ＢＦ－疾風のゲイル" },
      { jp: "カオス・ソーサラー", en: "Chaos Sorcerer", ch: "カオス・ソーサラー" },
      { jp: "ダーク・アームド・ドラゴン", en: "Dark Armed Dragon", ch: "暗黑武装龙" },
      { jp: "ダンディライオン", en: "Dandylion", ch: "蒲公英狮" },
      { jp: "Ｅ・ＨＥＲＯ エアーマン", en: "Elemental HERO Stratos", ch: "元素英雄 天空侠" },
      { jp: "イビリチュア・ガストクラーケ", en: "Evigishki Gustkraken", ch: "イビリチュア・ガストクラーケ" },
      { jp: "フォーミュラ・シンクロン", en: "Formula Synchron", ch: "方程式同调士" },
      { jp: "封印されしエクゾディア", en: "Exodia the Forbidden One", ch: "封印されしエクゾディア" },
      { jp: "剣闘獣ベストロウリィ", en: "Gladiator Beast Bestiari", ch: "剣闘獣ベストロウリィ" },
      { jp: "冥府の使者ゴーズ", en: "Gorz the Emissary of Darkness", ch: "冥府之使者 格斯" },
      { jp: "オネスト", en: "Honest", ch: "欧尼斯特" },
      { jp: "甲虫装機 ダンセル", en: "Inzektor Dragonfly", ch: "甲虫装机 豆娘" },
      { jp: "甲虫装機 ホーネット", en: "Inzektor Hornet", ch: "甲虫装机 大黄蜂" },
      { jp: "封印されし者の左腕", en: "Left Arm of the Forbidden One", ch: "封印されし者の左腕" },
      { jp: "封印されし者の左足", en: "Left Leg of the Forbidden One", ch: "封印されし者の左足" },
      { jp: "真六武衆－シエン", en: "Legendary Six Samurai - Shi En", ch: "真六武衆－シエン" },
      { jp: "ローンファイア・ブロッサム", en: "Lonefire Blossom", ch: "ローンファイア・ブロッサム" },
      { jp: "馬頭鬼", en: "Mezuki", ch: "馬頭鬼" },
      { jp: "メタモルポット", en: "Morphing Jar", ch: "メタモルポット" },
      { jp: "ネクロフェイス", en: "Necroface", ch: "ネクロフェイス" },
      { jp: "Ｎ・グラン・モール", en: "Neo-Spacian Grand Mole", ch: "新空间侠 大地鼹鼠" },
      { jp: "深淵の暗殺者", en: "Night Assailant", ch: "深淵の暗殺者" },
      { jp: "ゾンビキャリア", en: "Plaguespreader Zombie", ch: "ゾンビキャリア" },
      { jp: "封印されし者の右腕", en: "Right Arm of the Forbidden One", ch: "封印されし者の右腕" },
      { jp: "封印されし者の右足", en: "Right Leg of the Forbidden One", ch: "封印されし者の右足" },
      { jp: "レッドアイズ・ダークネスメタルドラゴン", en: "Red-Eyes Darkness Metal Dragon", ch: "レッドアイズ・ダークネスメタルドラゴン" },
      { jp: "クリッター", en: "Sangan", ch: "三眼怪" },
      { jp: "スポーア", en: "Spore", ch: "スポーア" },
      { jp: "ＴＧ ハイパー・ライブラリアン", en: "T.G. Hyper Librarian", ch: "科技属 超图书馆员" },
      { jp: "ＴＧ ストライカー", en: "T.G. Striker", ch: "科技属 突击兵" },
      { jp: "月読命", en: "Tsukuyomi", ch: "月読命" },
      { jp: "発条空母ゼンマイティ", en: "Wind-Up Carrier Zenmaity", ch: "发条空母 发条巨舰" },
      { jp: "高等儀式術", en: "Advanced Ritual Art", ch: "高等儀式術" },
      { jp: "闇の誘惑", en: "Allure of Darkness", ch: "暗之诱惑" },
      { jp: "黒い旋風", en: "Black Whirlwind", ch: "黒い旋風" },
      { jp: "月の書", en: "Book of Moon", ch: "月之书" },
      { jp: "異次元からの埋葬", en: "Burial from a Different Dimension", ch: "異次元からの埋葬" },
      { jp: "手札抹殺", en: "Card Destruction", ch: "手札抹殺" },
      { jp: "光の援軍", en: "Charge of the Light Brigade", ch: "光之援军" },
      { jp: "ブラック・ホール", en: "Dark Hole", ch: "黑洞" },
      { jp: "おろかな埋葬", en: "Foolish Burial", ch: "愚蠢的埋葬" },
      { jp: "六武の門", en: "Gateway of the Six", ch: "六武之门" },
      { jp: "大嵐", en: "Heavy Storm", ch: "大岚" },
      { jp: "インフェルニティガン", en: "Infernity Launcher", ch: "インフェルニティガン" },
      { jp: "リミッター解除", en: "Limiter Removal", ch: "リミッター解除" },
      { jp: "精神操作", en: "Mind Control", ch: "精神操作" },
      { jp: "モンスターゲート", en: "Monster Gate", ch: "モンスターゲート" },
      { jp: "死者蘇生", en: "Monster Reborn", ch: "死者苏生" },
      { jp: "ワン・フォー・ワン", en: "One for One", ch: "一对一" },
      { jp: "貪欲な壺", en: "Pot of Avarice", ch: "贪欲之壶" },
      { jp: "原初の種", en: "Primal Seed", ch: "原初の種" },
      { jp: "増援", en: "Reinforcement of the Army", ch: "增援" },
      { jp: "スケープ・ゴート", en: "Scapegoat", ch: "スケープ・ゴート" },
      { jp: "停戦協定", en: "Ceasefire", ch: "停戦協定" },
      { jp: "マジカル・エクスプロージョン", en: "Magical Explosion", ch: "マジカル・エクスプロージョン" },
      { jp: "異次元からの帰還", en: "Return from the Different Dimension", ch: "異次元からの帰還" },
      { jp: "神の宣告", en: "Solemn Judgment", ch: "神之宣告" },
      { jp: "転生の予言", en: "The Transmigration Prophecy", ch: "转生的预言" },
      { jp: "血の代償", en: "Ultimate Offering", ch: "血之代偿" },
      { jp: "光の護封壁", en: "Wall of Revealing Light", ch: "光の護封壁" },
    ],
    semiLimited: [
      { jp: "大天使クリスティア", en: "Archlord Kristya", ch: "大天使 克里斯提亚" },
      { jp: "ＢＦ－月影のカルート", en: "Blackwing - Kalut the Moon Shadow", ch: "ＢＦ－月影のカルート" },
      { jp: "カードガンナー", en: "Card Trooper", ch: "卡片炮击士" },
      { jp: "デブリ・ドラゴン", en: "Debris Dragon", ch: "デブリ・ドラゴン" },
      { jp: "Ｄ－ＨＥＲＯ ディアボリックガイ", en: "Destiny HERO - Malicious", ch: "Ｄ－ＨＥＲＯ ディアボリックガイ" },
      { jp: "氷結界の虎王ドゥローレン", en: "Dewloren, Tiger King of the Ice Barrier", ch: "冰结界之虎王 雪虎" },
      { jp: "ライトロード・サモナー ルミナス", en: "Lumina, Lightsworn Summoner", ch: "ライトロード・サモナー ルミナス" },
      { jp: "輪廻天狗", en: "Reborn Tengu", ch: "轮回天狗" },
      { jp: "レスキューラビット", en: "Rescue Rabbit", ch: "救援兔" },
      { jp: "召喚僧サモンプリースト", en: "Summoner Monk", ch: "召唤僧" },
      { jp: "神秘の代行者 アース", en: "The Agent of Mystery - Earth", ch: "神秘之代行者 地球" },
      { jp: "魔界発現世行きデスガイド", en: "Tour Guide From the Underworld", ch: "由魔界到现世的死亡导游" },
      { jp: "トラゴエディア", en: "Tragoedia", ch: "特拉戈迪亚" },
      { jp: "ヒーローアライブ", en: "A Hero Lives", ch: "ヒーローアライブ" },
      { jp: "連鎖爆撃", en: "Chain Strike", ch: "連鎖爆撃" },
      { jp: "Ｅ－エマージェンシーコール", en: "E - Emergency Call", ch: "E-紧急呼救" },
      { jp: "召集の聖刻印", en: "Hieratic Seal of Convocation", ch: "召集の聖刻印" },
      { jp: "魔法石の採掘", en: "Magical Stone Excavation", ch: "魔法石の採掘" },
      { jp: "強欲で謙虚な壺", en: "Pot of Duality", ch: "强欲而谦虚之壶" },
      { jp: "名推理", en: "Reasoning", ch: "名推理" },
      { jp: "王家の生け贄", en: "Royal Tribute", ch: "王家的牲祭" },
      { jp: "紫炎の狼煙", en: "Shien's Smoke Signal", ch: "紫炎の狼煙" },
      { jp: "奈落の落とし穴", en: "Bottomless Trap Hole", ch: "奈落的落穴" },
      { jp: "マインドクラッシュ", en: "Mind Crush", ch: "精神污染" },
      { jp: "聖なるバリア－ミラーフォース－", en: "Mirror Force", ch: "神圣防护罩 -反射镜力-" },
      { jp: "おジャマトリオ", en: "Ojama Trio", ch: "おジャマトリオ" },
      { jp: "神の警告", en: "Solemn Warning", ch: "神之警告" },
      { jp: "激流葬", en: "Torrential Tribute", ch: "激流葬" },
    ],
  },
  decks: [
    {
      slug: "pure-mermail-neppatei-10th-1st",
      tier: "Tier 1",
      difficulty: 4,
      accentColor: "from-cyan-500 to-blue-600",
      tournamentResult: {
        placement: "優勝",
        placementLocalized: PLACEMENT_1ST,
        tournamentName: "第10回熱波亭 個人戦（熱波亭3度優勝構築）",
        date: "2025/12",
        pilot: "スティーラー",
        sourceUrl: "https://note.com/neppatei1209/n/nee67f0f76b14",
        mainCount: 40,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "純海皇水精鱗（ジェネクス不採用・40枚）",
        en: "Pure Atlantean Mermail (Neppatei 3x Champion)",
        ch: "纯海皇水精鳞（热波亭三冠王40张构筑）",
        kr: "순수 해황 머메일 (열파정 3회 우승)",
        es: "Pure Atlantean Mermail (3x Campeón Neppatei)",
      },
      tagline: {
        jp: "ジェネクス軸を完全カットして40枚圧縮！《リビングデッド》×3＋ランク4軸でオピオンすら突破する熱波亭3冠レシピ",
        en: "3x Neppatei Champion: Zero Genex bricks, tight 40-card Rank 4 & Call of the Haunted engine",
        ch: "彻底舍弃次时代轴压缩至40张！3张活死人的呼声搭配R4强攻正面突破龙祖的冠军构筑",
        kr: "제넥스 축을 과감히 배제한 40장 압축! 리빙데드 3장 + 랭크 4로 오피온까지 돌파한 3관왕 레시피",
        es: "Tricampeón en Neppatei: sin Genex para evitar atascos, 40 cartas con Llamada de los Condenados ×3 y Rango 4",
      },
      overview: {
        jp: "第10回熱波亭個人戦をはじめ熱波亭で3度の優勝を誇るスティーラー選手の純海皇水精鱗。不純物になりやすい《ジェネクス・ウンディーネ》＆《コントローラー》をあえて外し、40枚に絞ることで《大嵐》やサイドメタ除去の引き込み率を最大化。《リビングデッドの呼び声》×3と《アビスフィアー》×3・《アビスグンデ》×2からダメージステップ中でもランク4展開や盤面破壊を仕掛け、天敵《ヴェルズ・オピオン》下でも《バハムート・シャーク》《ダイヤウルフ》で自在に戦えます。",
        en: "3-time Neppatei Champion build by pilot Steeler. Cuts Genex Undine/Controller entirely to eliminate bricking and stay at 40 cards—maximizing Heavy Storm and sideboard draws while pivoting into Rank 4 plays (Bahamut Shark, Diamond Dire Wolf, Maestroke) that beat Evilswarm Ophion cleanly.",
        ch: "三夺热波亭冠军的スティーラー选手纯海皇水精鳞。舍弃易卡手的次时代轴压缩至40张，提高大岚与副卡解场上手率；依靠3活死人+3死球+2昆德连动，即使在入魔龙祖封锁下也能用巴哈姆特鲨与恐牙狼轻松破局。",
        kr: "열파정 3회 우승 스틸러 선수의 순수 해황 머메일. 말림 요소인 제넥스를 빼고 40장으로 압축해 태풍·사이드 카드 드로우 확률을 높이고, 리빙데드 3장·어비스피어 3장으로 오피온 하에서도 바하무트 샤크·다이어울프로 돌파합니다.",
        es: "Lista tricampeona de Neppatei por Steeler. Elimina por completo a Genex para quedarse en 40 cartas limpias, maximizando robos de Tormenta Fuerte y jugando cómodamente bajo Ofión con Tiburón Bahamut y Lobo Terible Diamante.",
      },
      strengths: {
        jp: [
          "ジェネクス不採用により手札事故が激減し、40枚構築でパワーカードの引き込みが安定",
          "《アビスフィアー》×3＋《リビングデッドの呼び声》×3＋《サルベージ》×3による異常な継戦能力",
          "《ヴェルズ・オピオン》下でもランク4軸（バハムート・シャーク→アビストリーテ）で戦える柔軟性",
        ],
        en: [
          "Zero Genex Controller bricks; crisp 40-card consistency",
          "3 Abyss-sphere + 3 Call of the Haunted + 3 Salvage create endless grind loops",
          "Plays smoothly under Evilswarm Ophion via Rank 4 Bahamut Shark → Abysstrite",
        ],
        ch: [
          "无次时代控制员卡手风险，40张构筑稳定性拉满",
          "3死球+3活死人+3打捞构筑近乎无限的资源循环",
          "面对龙祖压制可丝滑切换巴哈姆特鲨→特里忒的R4打法",
        ],
        kr: [
          "제넥스 컨트롤러 패 말림 제로, 40장 최상급 안정성",
          "어비스피어 3·리빙데드 3·샐비지 3의 압도적 지속력",
          "오피온 하에서도 바하무트 샤크→어비스트리테 R4 플랜으로 돌파 가능",
        ],
        es: [
          "Cero manos atascadas con Controlador Genex y consistencia pura de 40 cartas",
          "3 Abismo-Esfera + 3 Llamada de los Condenados + 3 Rescate crean recursos infinitos",
          "Juega alrededor de Ofión mediante Rango 4 Tiburón Bahamut → Abistrite",
        ],
      },
      weaknesses: {
        jp: [
          "《ソウルドレイン》《次元の裂け目》《マクロコスモス》に対してはサイドの《砂塵の大竜巻》×3＋《サイクロン》3枚体制で確実に割る必要あり",
        ],
        en: [
          "Must answer Soul Drain & Dimensional Fissure post-side using 3 MST + 3 Dust Tornado",
        ],
        ch: [
          "换边后需依靠3旋风+3沙尘大龙卷及时处理灵魂抽取与次元裂缝",
        ],
        kr: [
          "사이드전 소울 드레인·차원의 틈에 대비해 3싸이크론 + 3모래 먼지 대룡권 활용 필수",
        ],
        es: [
          "Tras Side Deck necesita limpiar Drenaje de Almas y Fisura con 3 Tifón + 3 Tornado de Polvo",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "パイク＋グンデ＆リビングデッド → 相手ターン割り込み＆バハムート・シャーク",
            en: "Abysspike + Abyssgunde + Call of the Haunted → Bahamut Shark Loop",
            ch: "狗鱼兵 + 昆德 + 活死人 → 巴哈姆特鲨循环",
            kr: "어비스파이크 + 어비스군데 + 리빙데드 → 바하무트 샤크 루프",
            es: "Abispica + Abisgunde + Llamada → Ciclo Tiburón Bahamut",
          },
          steps: {
            jp: "《アビスフィアー》や《リビングデッドの呼び声》で墓地の《アビスパイク》を蘇生し《アビスグンデ》を捨てて海皇サーチ＆墓地水精鱗蘇生。自ターンに《バハムート・シャーク》→《アビストリーテ》へ繋ぎ強固なリソース盤面を築く。",
            en: "Revive Abysspike with Call/Sphere, discard Abyssgunde to search Atlanteans and revive a Mermail, then overlay into Bahamut Shark → Mermail Abysstrite for unstoppable value.",
            ch: "用活死人或死球苏生狗鱼兵，丢弃昆德检索海皇并拉墓地水精鳞，叠放巴哈姆特鲨特召特里忒建立滚雪球优势。",
            kr: "리빙데드·어비스피어로 파이크를 소생해 군데를 버리며 해황 서치 & 수생린 소생, 바하무트 샤크→어비스트리테로 완벽한 자원전을 펼칩니다.",
            es: "Revive a Abispica con Llamada/Esfera, descarta Abisgunde para buscar Atlantes y revivir otro Mermail, y sobrepón en Tiburón Bahamut → Abistrite.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "ゼンマイ / 4軸炎星", en: "Wind-Up / Fire Fist", ch: "发条 / 4轴炎星", kr: "태엽 / 4축 염성", es: "Wind-Up / Fire Fist" },
          rating: "Favored",
          note: {
            jp: "海皇の狙撃兵・重装兵による盤面破壊と《激流葬》×2でテンポを完全に掌握できる。",
            en: "Marksman/Heavy Infantry destruction and 2 Torrential Tribute overwhelm their boards.",
            ch: "海皇狙击兵与重装兵的持续炸卡配合2张激流葬稳稳掌控节奏。",
            kr: "저격병·중장병의 연속 파괴와 격류장 2장으로 템포를 완벽 장악.",
            es: "Tirador e Infantería junto a 2 Tributo Torrencial desmontan sus tableros.",
          },
        },
        {
          opponent: { jp: "ヴェルズ", en: "Evilswarm", ch: "入魔", kr: "벨즈", es: "Evilswarm" },
          rating: "Even",
          note: {
            jp: "オピオン対策の《バハムート・シャーク》《ダイヤウルフ》《マエストローク》が豊富で五分以上に戦える。",
            en: "Rank 4 toolbox (Diamond Dire Wolf, Maestroke, Bahamut Shark) makes Ophion very manageable.",
            ch: "R4工具箱（恐牙狼、剑击指挥、巴哈姆特鲨）齐全，面对龙祖完全不虚。",
            kr: "다이어울프·마에스트로크·바하무트 샤크 덕분에 오피온 상대로도 대등 이상.",
            es: "La caja Rango 4 (Lobo Diamante, Maestroke, Bahamut) permite superar a Ofión con solvencia.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("水精鱗－リードアビス", "Mermail Abyssleed", 1, "水精鳞-利德深渊鲸"),
          c("水精鱗－メガロアビス", "Mermail Abyssmegalo", 2, "水精鳞-巨齿深渊鲨"),
          c("水精鱗－アビスパイク", "Mermail Abysspike", 3, "水精鳞-狗鱼兵"),
          c("水精鱗－アビスタージ", "Mermail Abyssturge", 1, "水精鳞-深渊鲟鱼"),
          c("水精鱗－アビスリンデ", "Mermail Abysslinde", 3, "水精鳞-深渊琳德"),
          c("水精鱗－アビスグンデ", "Mermail Abyssgunde", 2, "水精鳞-深渊昆德"),
          c("海皇の竜騎隊", "Atlantean Dragoons", 3, "海皇的龙骑队"),
          c("海皇の狙撃兵", "Atlantean Marksman", 3, "海皇的狙击兵"),
          c("海皇の重装兵", "Atlantean Heavy Infantry", 3, "海皇的重装兵"),
          c("深海のディーヴァ", "Deep Sea Diva", 2, "深海的歌姬"),
        ],
        spells: [
          c("サルベージ", "Salvage", 3, "打捞"),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("大嵐", "Heavy Storm", 1, "大岚"),
        ],
        traps: [
          c("アビスフィアー", "Abyss-sphere", 3, "深渊死球"),
          c("リビングデッドの呼び声", "Call of the Haunted", 3, "活死人的呼声"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("激流葬", "Torrential Tribute", 2, "激流葬"),
        ],
        extra: [
          c("発条機雷ゼンマイン", "Wind-Up Zenmaines", 1, "发条机雷 发条雷"),
          c("水精鱗－アビストリーテ", "Mermail Abysstrite", 2, "水精鳞-深渊特里忒"),
          c("バハムート・シャーク", "Bahamut Shark", 2, "巴哈姆特鲨"),
          c("No.50 ブラック・コーン号", "Number 50: Blackship of Corn", 1, "No.50 黑玉米号"),
          c("交響魔人マエストローク", "Maestroke the Symphony Djinn", 1, "交响魔人 剑击指挥"),
          c("ガガガガンマン", "Gagaga Cowboy", 1, "我我我枪手"),
          c("恐牙狼 ダイヤウルフ", "Diamond Dire Wolf", 1, "恐牙狼 钻石恐狼"),
          c("No.11 ビッグ・アイ", "Number 11: Big Eye", 1, "No.11 巨眼"),
          c("アームズ・エイド", "Armory Arm", 1, "武器手套"),
          c("A・O・J カタストル", "Ally of Justice Catastor", 1, "正义盟军 灾亡兽"),
          c("氷結界の虎王ドゥローレン", "Dewloren, Tiger King of the Ice Barrier", 1, "冰结界之虎王 雪虎"),
          c("氷結界の龍 グングニール", "Gungnir, Dragon of the Ice Barrier", 1, "冰结界之龙 神枪龙"),
          c("スクラップ・ドラゴン", "Scrap Dragon", 1, "废铁龙"),
        ],
        side: [
          c("聖なるあかり", "Consecrated Light", 2, "神圣之光"),
          c("増殖するG", "Maxx \"C\"", 3, "增殖的G"),
          c("エフェクト・ヴェーラー", "Effect Veiler", 2, "效果遮蒙者"),
          c("スカル・マイスター", "Skull Meister", 2, "骷髅大王"),
          c("サイクロン", "Mystical Space Typhoon", 1, "旋风"),
          c("砂塵の大竜巻", "Dust Tornado", 3, "沙尘之大龙卷"),
          c("群雄割拠", "Rivalry of Warlords", 2, "群雄割据"),
        ],
      },
    },
    {
      slug: "wind-up-tenki-neppatei-5th-1st",
      tier: "Tier 1",
      difficulty: 4,
      accentColor: "from-amber-500 to-orange-600",
      tournamentResult: {
        placement: "優勝",
        placementLocalized: PLACEMENT_1ST,
        tournamentName: "第5回熱波亭 個人戦",
        date: "2024",
        pilot: "める",
        sourceUrl: "https://note.com/neppatei1209/n/nee67f0f76b14",
        mainCount: 40,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "ゼンマイ（炎舞－「天璣」3積型）",
        en: "Wind-Up — Tenki Engine (Neppatei 5th 1st)",
        ch: "天玑发条（第5回热波亭冠军）",
        kr: "태엽·천기형 (제5회 열파정 우승)",
        es: "Wind-Up — Motor Tenki (1.º Neppatei 5)",
      },
      tagline: {
        jp: "《炎舞－「天璣」》×3でラビット＆ユウシへアクセス！先攻ルーラー＋紋章神＆後攻ヴォルカワンキルの熱波亭優勝構築",
        en: "1st Place Neppatei: 3 Fire Formation - Tenki searching Wind-Up Rabbit & Bear + Shock Master Lock",
        ch: "3张炎舞-天玑检索发条兔与暗炎星熊！兼具先攻色支压制与火山恐龙斩杀的热波亭冠军卡表",
        kr: "염무-천기 3장으로 래빗 & 유우시 서치! 선공 쇼크 마스터와 후공 볼카 원킬의 열파정 우승 덱",
        es: "Campeón en Neppatei: 3 Tenki buscando Conejo y Oso + Bloqueo Amo del Choque y OTK Volcasaurio",
      },
      overview: {
        jp: "第5回熱波亭個人戦で優勝を果たしためる選手のゼンマイ。定番のマジシャン＋シャーク＆デスガイド展開に加え、《炎舞－「天璣」》×3と《暗炎星－ユウシ》×1を組み込むことで、《ゼンマイラビット》の安定確保と盤面除去を両立。《サイクロン》×3・《ナイト・ショット》×2・《大嵐》×1の計6枚バック除去で確実にコンボを通します。",
        en: "1st Place at 5th Neppatei (pilot: Meru). Enhances the classic Magician + Shark / Tour Guide shell with 3 Fire Formation - Tenki (searching Wind-Up Rabbit and Brotherhood of the Fire Fist - Bear) plus 6 backrow sweepers (3 MST, 2 Night Beam, 1 Heavy Storm) to force Shock Master or Volcasaurus OTKs through.",
        ch: "第5回热波亭冠军める选手的天玑发条。在经典的魔术师+鲨鱼与导游体系外融入3张天玑与1张暗炎星熊，大幅提高发条兔上手率与解场手段，6张拆后场保障展开丝滑通过。",
        kr: "제5회 열파정 개인전 우승 메루 선수의 태엽. 매지션+샤크·데스가이드에 《염무-「천기」》 3장과 《암염성-유우시》를 탑재해 태엽 래빗 서치와 돌파력을 모두 끌어올렸습니다.",
        es: "Campeón del 5.º Neppatei (piloto: Meru). Mejora el motor clásico de Mago + Tiburón con 3 Tenki (buscando Conejo y Oso) y 6 cartas de limpieza de backrow para asegurar Amo del Choque u OTKs.",
      },
      strengths: {
        jp: [
          "マジシャン＋シャークの2枚から先攻《ショック・ルーラー》＆《コート・オブ・アームズ》制圧が可能",
          "《炎舞－「天璣」》×3が《ゼンマイラビット》と《暗炎星－ユウシ》を使い分けられる超万能サーチ",
          "《No.61 ヴォルカザウルス》→《ガイアドラグーン》の即死ワンキルルート搭載",
        ],
        en: [
          "2-card Magician + Shark sets up Turn-1 Shock Master or Heraldry Crest locks",
          "3 Tenki flexibly searches Wind-Up Rabbit for Factory loops or Bear for monster removal",
          "Volcasaurus → Gaia Dragon finishes games out of nowhere",
        ],
        ch: [
          "魔术师+鲨鱼两卡即可做出先攻色之支配者压制",
          "3张天玑灵活检索发条兔配合制造厂或检索炎星熊解怪",
          "火山恐龙叠迅雷盖亚提供极高斩杀爆发",
        ],
        kr: [
          "매지션+샤크 2장으로 선공 쇼크 마스터 즉시 전개",
          "천기 3장으로 태엽 래빗(매뉴팩처 루프)과 유우시(파괴) 유연 선택",
          "볼카사우루스 → 가이아 드라군 원킬 루트 탑재",
        ],
        es: [
          "Mago + Tiburón en 2 cartas montan Amo del Choque en Turno 1",
          "3 Tenki buscan Conejo para Fábrica u Oso para limpiar monstruos",
          "Volcasaurio → Dragón Gaia remata partidas al instante",
        ],
      },
      weaknesses: {
        jp: [
          "《エフェクト・ヴェーラー》《増殖するG》がマジシャン・マイティに刺さりやすい",
          "サイドの《オーバースペック》×3・《次元の裂け目》×3・《ソウルドレイン》×2で水精鱗・ヴェルズを対策",
        ],
        en: [
          "Effect Veiler & Maxx \"C\" on Magician/Zenmaity require playing around with Factory + Rabbit",
          "Sides 3 Overworked, 3 Dimensional Fissure, and 2 Soul Drain for Fire Fist/Mermail",
        ],
        ch: [
          "魔术师与发条空母惧怕效果遮蒙者与增殖的G",
          "副卡投入3张超载（Overworked）、3次元裂缝与2灵魂抽取精准针对主流",
        ],
        kr: [
          "매지션·마이티에 맞는 뵐러·증식의 G 케어가 중요",
          "사이드 오버 스펙 3·차원의 틈 3·소울 드레인 2로 염성·머메일 대응",
        ],
        es: [
          "Ocultador y Maxx \"C\" sobre Mago/Zenmaity exigen jugar con Fábrica + Conejo",
          "Side con 3 Sobrecargado, 3 Fisura Dimensional y 2 Drenaje de Almas",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "マジシャン＋シャーク → 先攻ショック・ルーラー＆盤面制圧",
            en: "Magician + Shark → Turn-1 Shock Master Lock",
            ch: "魔术师 + 鲨鱼 → 先攻色之支配者压制",
            kr: "매지션 + 샤크 → 선공 쇼크 마스터 제압",
            es: "Mago + Tiburón → Bloqueo Amo del Choque Turno 1",
          },
          steps: {
            jp: "マジシャン召喚→シャーク特殊召喚→マジシャン2体目リクルート→シャーク効果でレベル調整→マイティ経由でレベル4を3体並べて《No.16 色の支配者ショック・ルーラー》着地。",
            en: "Summon Magician, Special Summon Shark, recruit 2nd Magician, adjust Shark's level, climb via Zenmaity into 3 Level 4s for Number 16: Shock Master.",
            ch: "通召魔术师特召鲨鱼，连锁拉出第二只魔术师并经由发条空母叠放No.16色之支配者。",
            kr: "매지션 소환 → 샤크 특소 → 2번째 매지션 리크루트 → 마이티 경유로 4레벨 3장을 모아 쇼크 마스터를 세웁니다.",
            es: "Invoca Mago y Tiburón, trae segundo Mago, escala con Zenmaity y junta 3 Nivel 4 para Amo del Choque.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "セイクリッド / 白インフェルニティ", en: "Constellar / Infernity", ch: "星圣 / 白永火", kr: "세이크리드 / 인페르니티", es: "Constellar / Infernity" },
          rating: "Favored",
          note: {
            jp: "先攻ショック・ルーラーと6枚のバック除去で主導権を渡さない。",
            en: "Turn-1 Shock Master plus 6 backrow removal spells dominate tempo.",
            ch: "先攻色支配合6张拆后场牢牢掌握主动权。",
            kr: "선공 쇼크 마스터와 6장의 마함 제거로 주도권 장악.",
            es: "Amo del Choque en Turno 1 y 6 cartas anti-backrow controlan el duelo.",
          },
        },
        {
          opponent: { jp: "純海皇水精鱗", en: "Pure Mermail", ch: "纯海皇水精鳞", kr: "순수 해황 머메일", es: "Pure Mermail" },
          rating: "Even",
          note: {
            jp: "先攻ルーラー（モンスター宣言）とサイドの《次元の裂け目》×3・《ソウルドレイン》×2が勝負の鍵。",
            en: "Shock Master calling Monsters and siding 3 Fissure + 2 Soul Drain decide the match.",
            ch: "先攻色支宣言怪兽与换边后3裂缝2魂抽是制胜关键。",
            kr: "선공 루러(몬스터 선언)와 사이드 차원의 틈 3·소울 드레인 2가 승부처.",
            es: "Amo del Choque declarando Monstruos + 3 Fisura y 2 Drenaje en Side deciden.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("ゼンマイシャーク", "Wind-Up Shark", 3, "发条鲨鱼"),
          c("ゼンマイマジシャン", "Wind-Up Magician", 3, "发条魔术师"),
          c("ゼンマイラビット", "Wind-Up Rabbit", 3, "发条兔"),
          c("ゼンマイネズミ", "Wind-Up Rat", 2, "发条鼠"),
          c("魔界発現世行きデスガイド", "Tour Guide From the Underworld", 2, "由魔界到现世的死亡导游"),
          c("ゼンマイウォリアー", "Wind-Up Warrior", 1, "发条战士"),
          c("クリッター", "Sangan", 1, "三眼怪"),
          c("暗炎星－ユウシ", "Brotherhood of the Fire Fist - Bear", 1, "暗炎星-熊志"),
        ],
        spells: [
          c("ゼンマイマニュファクチュア", "Wind-Up Factory", 3, "发条制造厂"),
          c("サイクロン", "Mystical Space Typhoon", 3, "旋风"),
          c("炎舞－「天璣」", "Fire Formation - Tenki", 3, "炎舞-「天玑」"),
          c("ナイト・ショット", "Night Beam", 2, "夜摄"),
          c("強欲で謙虚な壺", "Pot of Duality", 2, "强欲而谦虚之壶"),
          c("大嵐", "Heavy Storm", 1, "大岚"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
        ],
        traps: [
          c("激流葬", "Torrential Tribute", 2, "激流葬"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("聖なるバリア －ミラーフォース－", "Mirror Force", 2, "神圣防护罩 -反射镜力-"),
          c("奈落の落とし穴", "Bottomless Trap Hole", 2, "奈落的落穴"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
        ],
        extra: [
          c("M.X－セイバー インヴォーカー", "M-X-Saber Invoker", 1, "M.X-剑士 招来者"),
          c("発条空母ゼンマイティ", "Wind-Up Carrier Zenmaity", 1, "发条空母 发条巨舰"),
          c("発条機雷ゼンマイン", "Wind-Up Zenmaines", 1, "发条机雷 发条雷"),
          c("No.16 色の支配者ショック・ルーラー", "Number 16: Shock Master", 1, "No.16 色之支配者"),
          c("No.69 紋章神コート・オブ・アームズ", "Number 69: Heraldry Crest", 1, "No.69 纹章神 盾徽"),
          c("No.61 ヴォルカザウルス", "Number 61: Volcasaurus", 1, "No.61 火山恐龙"),
          c("迅雷の騎士ガイアドラグーン", "Gaia Dragon, the Thunder Charger", 1, "迅雷之骑士 盖亚龙骑士"),
          c("発条装攻ゼンマイオー", "Wind-Up Arsenal Zenmaioh", 1, "发条装攻 发条王"),
          c("交響魔人マエストローク", "Maestroke the Symphony Djinn", 1, "交响魔人 剑击指挥"),
          c("恐牙狼 ダイヤウルフ", "Diamond Dire Wolf", 1, "恐牙狼 钻石恐狼"),
          c("No.50 ブラック・コーン号", "Number 50: Blackship of Corn", 1, "No.50 黑玉米号"),
          c("フォトン・バタフライ・アサシン", "Photon Papilloperative", 1, "光子蝶刺客"),
          c("No.17 リバイス・ドラゴン", "Number 17: Leviathan Dragon", 1, "No.17 海恶龙"),
          c("No.106 巨岩掌ジャイアント・ハンド", "Number 106: Giant Hand", 1, "No.106 巨岩掌 巨手"),
          c("No.20 蟻岩土ブリリアント", "Number 20: Giga-Brilliant", 1, "No.20 蚁岩土 辉蚁"),
        ],
        side: [
          c("スノーマンイーター", "Snowman Eater", 2, "雪人食者"),
          c("増殖するG", "Maxx \"C\"", 3, "增殖的G"),
          c("次元の裂け目", "Dimensional Fissure", 3, "次元裂缝"),
          c("砂塵の大竜巻", "Dust Tornado", 2, "沙尘之大龙卷"),
          c("オーバースペック", "Overworked", 3, "超载 / 过劳"),
          c("ソウルドレイン", "Soul Drain", 2, "灵魂抽取"),
        ],
      },
    },
    {
      slug: "white-infernity-grimoire-cs-8th-1st",
      tier: "Tier 1",
      difficulty: 5,
      accentColor: "from-fuchsia-600 to-purple-700",
      tournamentResult: {
        placement: "優勝",
        placementLocalized: PLACEMENT_1ST,
        tournamentName: "第8回グリモCS（大阪・心斎橋 / 5勝1敗）",
        date: "2026/11/29",
        pilot: "くえ",
        sourceUrl: "https://note.com/grimoire_cs/n/nb944cedf89e6",
        mainCount: 46,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "白インフェルニティ（ブラック・ガーデン型）",
        en: "White Infernity — Black Garden (Grimoire CS 1st)",
        ch: "黑花园白永火（第8回Grimoire CS冠军）",
        kr: "백 인페르니티·블랙 가든형 (제8회 그리모 CS 우승)",
        es: "Infernity Blanco — Jardín Negro (1.º Grimoire CS)",
      },
      tagline: {
        jp: "大会唯一のインフェルニティ使用者が水精鱗×2・ゼンマイ・炎星・セイクリッドを全撃破して優勝した46枚構築！",
        en: "1st Place Grimoire CS (5-1): Sole Infernity pilot beats Wind-Up, 2x Mermail, Fire Fist & Constellar",
        ch: "全场唯一永火牌手连克发条、双水精鳞、炎星与星圣强势夺冠的46张黑花园构筑！",
        kr: "대회 유일 인페르니티 유저가 머메일 2연승·태엽·염성·세이크리드를 모두 꺾고 우승한 46장 구축!",
        es: "Campeón en Grimoire CS (5-1): único jugador Infernity vence a Wind-Up, 2x Mermail, Fire Fist y Constellar",
      },
      overview: {
        jp: "第8回グリモCSで5勝1敗（ゼンマイ2-0、水精鱗2-1、水精鱗2-0、準決勝4軸炎星2-1、決勝セイクリッド2-1）の圧巻の戦績で優勝したくえ選手の白インフェルニティ。《ブラック・ガーデン》×2＋《テラ・フォーミング》×3＋《ZERO-MAX》×3＋《簡易融合》×2を駆使し、《ラヴァルバル・チェイン》経由で《煉獄龍 オーガ・ドラグーン》＋《インフェルニティ・バリア》/《ブレイク》の鉄壁制圧盤面を構築します。",
        en: "1st Place at 8th Grimoire CS (pilot: Kue, 5-1 overall, defeating Wind-Up, Mermail twice, Fire Fist, and Constellar in Finals). Uses 46 cards to keep combo targets in deck alongside 2 Black Garden, 3 Terraforming, 3 ZERO-MAX, and 2 Instant Fusion to end on Void Ogre Dragon + Infernity Barrier/Break.",
        ch: "第8回Grimoire CS冠军くえ选手的黑花园白永火，一路击败发条、两套水精鳞、4轴炎星与星圣登顶。46张构筑搭配2黑花园、3星球改造、3ZERO-MAX与2简易融合，做出炼狱龙配永火护罩与破坏的铁壁终场。",
        kr: "제8회 그리모 CS 우승(쿠에 선수, 5승 1패). 46장 구축에 블랙 가든 2·테라포밍 3·ZERO-MAX 3·간이융합 2를 결합해 라바르바르 체인 경유로 연옥룡 오우거 드라군 + 인페르니티 배리어/브레이크 필드를 완성합니다.",
        es: "Campeón del 8.º Grimoire CS (piloto: Kue, 5-1). Lista de 46 cartas con 2 Jardín Negro, 3 Terraformación, 3 ZERO-MAX y 2 Fusión Instantánea para terminar en Dragón Ogro del Vacío + Barrera/Ruptura Inférnica.",
      },
      strengths: {
        jp: [
          "《ブラック・ガーデン》が相手の攻撃力を半減しつつ、ローズトークンから《デーモン》等を蘇生する二重の凶悪ギミック",
          "《煉獄龍 オーガ・ドラグーン》＋《インフェルニティ・バリア》×2＋《ブレイク》×2は1209最強の制圧盤面",
          "《サイクロン》×3・《ナイト・ショット》×3・《大嵐》×1の計7枚バック除去で後攻からの捲りも強力",
        ],
        en: [
          "Black Garden halves opponent ATK while reviving Archfiend/Necromancer via Rose Tokens",
          "Void Ogre Dragon + Infernity Barrier + Break is the strongest Turn-1 board in 1209",
          "7 main-deck backrow removal spells (3 MST, 3 Night Beam, 1 Heavy Storm) clear traps effortlessly",
        ],
        ch: [
          "黑花园既能减半对手攻击力，又能利用衍生物苏生永火恶魔",
          "炼狱龙+永火护罩+永火破坏构成1209环境最强终场压制",
          "主卡7张拆后场（3旋风+3夜摄+1大岚）保障后攻强行突破",
        ],
        kr: [
          "블랙 가든으로 상대 타점을 반감하면서 데몬 등을 소생하는 이중 시너지",
          "연옥룡 오우거 드라군 + 배리어·브레이크는 1209 최강 제압 필드",
          "7장의 메인 마함 제거로 후공 돌파력도 최상급",
        ],
        es: [
          "Jardín Negro divide el ATK rival y revive a Archidemonio mediante Fichas Rosa",
          "Dragón Ogro del Vacío + Barrera y Ruptura forman el campo más duro de 1209",
          "7 cartas anti-backrow en Main Deck facilitan romper trampas yendo segundo",
        ],
      },
      weaknesses: {
        jp: [
          "手札0枚を維持するプレイ難度が極めて高く、《増殖するG》《エフェクト・ヴェーラー》の受けルート熟知が必須",
        ],
        en: [
          "Very high skill ceiling—requires precise hand-emptying sequencing through Veiler and Maxx \"C\"",
        ],
        ch: [
          "极高操作难度，空手展开与顶坑路线需要大量实战积累",
        ],
        kr: [
          "패 0장 유지와 패트랩 케어에 매우 높은 파일럿 숙련도 요구",
        ],
        es: [
          "Altísima exigencia técnica para vaciar la mano alrededor de Ocultador y Maxx \"C\"",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "チェイン＋ブラック・ガーデン → デーモン連打＆オーガ・ドラグーン＋バリア",
            en: "Lavalval Chain + Black Garden → Archfiend Loop & Void Ogre + Barrier",
            ch: "熔岩谷锁链龙 + 黑花园 → 永火恶魔连打与炼狱龙+护罩",
            kr: "라바르바르 체인 + 블랙 가든 → 데몬 연타 & 오우거 드라군 + 배리어",
            es: "Cadena Lavalval + Jardín Negro → Ciclo Archidemonio y Dragón Ogro",
          },
          steps: {
            jp: "《ダーク・グレファー》や《サモンプリースト》から《ラヴァルバル・チェイン》を出し、デッキトップへ《インフェルニティ・デーモン》を置くか墓地へ《ヘルウェイ・パトロール》を落とす。《インフェルニティ・ガン》や《ZERO-MAX》で蘇生を連鎖させ、《煉獄龍 オーガ・ドラグーン》と《バリア》2枚を構えてターンを返す。",
            en: "Make Lavalval Chain via Grepher/Monk to dump Stygian Street Patrol or stack Archfiend, loop revivals with Launcher, ZERO-MAX, and Black Garden into Void Ogre Dragon + set Barriers/Breaks.",
            ch: "通过黑骑士或召唤僧叠放锁链龙精准堆墓，衔接永火炮、ZERO-MAX与黑花园无限检索终场做出炼狱龙与多张永火红坑。",
            kr: "그레퍼·서몬 프리스트로 체인을 세워 헬웨이 패트롤을 묻고, 건·ZERO-MAX·블랙 가든으로 전개해 연옥룡 오우거 드라군 + 배리어를 완성합니다.",
            es: "Invoca Cadena Lavalval con Grepher/Monje, encadena Lanzador, ZERO-MAX y Jardín Negro hasta terminar en Dragón Ogro del Vacío y Barreras.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "純海皇水精鱗", en: "Pure Mermail", ch: "纯海皇水精鳞", kr: "순수 해황 머메일", es: "Pure Mermail" },
          rating: "Favored",
          note: {
            jp: "本大会でも水精鱗相手に2戦2勝！先攻制圧と《ブラック・ガーデン》の打点半減が刺さる。",
            en: "Went 2-0 in matches vs Mermail at Grimoire CS—Black Garden + Barrier completely lock them out.",
            ch: "本届赛事对阵水精鳞2战全胜，先攻压制与黑花园减攻极度克制。",
            kr: "실제 대회에서도 머메일 상대 2전 전승! 선공 제압과 블랙 가든이 치명적.",
            es: "Logró 2-0 en matches contra Mermail en Grimoire CS gracias a Jardín Negro y Barrera.",
          },
        },
        {
          opponent: { jp: "ヴェルズ", en: "Evilswarm", ch: "入魔", kr: "벨즈", es: "Evilswarm" },
          rating: "Unfavored",
          note: {
            jp: "《ヴェルズ・オピオン》下ではシンクロが止まるため、《恐牙狼 ダイヤウルフ》×2で優先処理する。",
            en: "Evilswarm Ophion blocks high-level Synchros; clear it first with 2 Diamond Dire Wolf.",
            ch: "入魔龙祖封锁高星同调，需优先用2张恐牙狼钻石恐狼解场。",
            kr: "오피온은 다이어울프 2장과 브레이크로 우선 처리하는 것이 핵심.",
            es: "Ofión frena Sincros altos; elimínalo primero con 2 Lobo Terible Diamante.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("インフェルニティ・デーモン", "Infernity Archfiend", 3, "永火恶魔"),
          c("インフェルニティ・ビートル", "Infernity Beetle", 3, "永火甲虫"),
          c("ダーク・グレファー", "Dark Grepher", 3, "暗黑格雷法"),
          c("インフェルニティ・ネクロマンサー", "Infernity Necromancer", 2, "永火死灵师"),
          c("終末の騎士", "Armageddon Knight", 2, "终末之骑士"),
          c("召喚僧サモンプリースト", "Summoner Monk", 2, "召唤僧"),
          c("ヘルウェイ・パトロール", "Stygian Street Patrol", 2, "地狱公路巡警"),
          c("BF－精鋭のゼピュロス", "Blackwing - Zephyros the Elite", 1, "黑羽-精锐之泽费洛斯"),
        ],
        spells: [
          c("テラ・フォーミング", "Terraforming", 3, "星球改造"),
          c("サイクロン", "Mystical Space Typhoon", 3, "旋风"),
          c("ナイト・ショット", "Night Beam", 3, "夜摄"),
          c("ZERO-MAX", "ZERO-MAX", 3, "ZERO-MAX"),
          c("ブラック・ガーデン", "Black Garden", 2, "黑色花园"),
          c("簡易融合", "Instant Fusion", 2, "简易融合"),
          c("インフェルニティ・ガン", "Infernity Launcher", 1, "永火炮"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("おろかな埋葬", "Foolish Burial", 1, "愚蠢的埋葬"),
          c("増援", "Reinforcement of the Army", 1, "增援"),
          c("大嵐", "Heavy Storm", 1, "大岚"),
        ],
        traps: [
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("インフェルニティ・バリア", "Infernity Barrier", 2, "永火护罩"),
          c("インフェルニティ・ブレイク", "Infernity Break", 2, "永火破坏"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
        ],
        extra: [
          c("ラヴァルバル・チェイン", "Lavalval Chain", 2, "熔岩谷锁链龙"),
          c("恐牙狼 ダイヤウルフ", "Diamond Dire Wolf", 2, "恐牙狼 钻石恐狼"),
          c("ジェムナイト・パール", "Gem-Knight Pearl", 1, "宝石骑士·珍珠"),
          c("ガガガガンマン", "Gagaga Cowboy", 1, "我我我枪手"),
          c("虚空海竜リヴァイエール", "Leviair the Sea Dragon", 1, "虚空海龙 利维艾尔"),
          c("カオス・ウィザード", "Kamionwizard", 1, "混沌巫师（融合）"),
          c("フュージョニスト", "Fusionist", 1, "融合体"),
          c("煉獄龍 オーガ・ドラグーン", "Void Ogre Dragon", 1, "炼狱龙 食人魔龙"),
          c("ワンハンドレッド・アイ・ドラゴン", "Hundred Eyes Dragon", 1, "百眼龙"),
          c("スターダスト・ドラゴン", "Stardust Dragon", 1, "星尘龙"),
          c("大地の騎士ガイアナイト", "Gaia Knight, the Force of Earth", 2, "大地之骑士 盖亚骑士"),
          c("A・O・J カタストル", "Ally of Justice Catastor", 1, "正义盟军 灾亡兽"),
        ],
        side: [
          c("カオスポッド", "Morphing Jar #2", 2, "混沌壶"),
          c("バトルフェーダー", "Battle Fader", 1, "消战者"),
          c("デッキロック", "Deck Lockdown", 3, "卡组封锁"),
          c("転生の予言", "The Transmigration Prophecy", 1, "转生的预言"),
          c("ブレイクスルー・スキル", "Breakthrough Skill", 2, "突破技能"),
          c("王宮の鉄壁", "Imperial Iron Wall", 2, "王宫的铁壁"),
          c("ソウルドレイン", "Soul Drain", 2, "灵魂抽取"),
          c("トラップ・スタン", "Trap Stun", 2, "陷阱无力化"),
        ],
      },
    },
    {
      slug: "constellar-grimoire-cs-8th-2nd",
      tier: "Tier 1",
      difficulty: 2,
      accentColor: "from-yellow-500 to-amber-600",
      tournamentResult: {
        placement: "準優勝",
        placementLocalized: PLACEMENT_2ND,
        tournamentName: "第8回グリモCS（大阪・心斎橋 / 全9回連続ベスト4以上テーマ）",
        date: "2026/11/29",
        pilot: "ルシア・ウロボロス",
        sourceUrl: "https://note.com/grimoire_cs/n/nb944cedf89e6",
        mainCount: 41,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "セイクリッド（安全地帯・天璣型）",
        en: "Constellar — Safe Zone & Tenki (Grimoire CS 2nd)",
        ch: "安全地带星圣（第8回Grimoire CS亚军）",
        kr: "세이크리드·안전지대형 (제8회 그리모 CS 준우승)",
        es: "Constellar — Zona Segura (2.º Grimoire CS)",
      },
      tagline: {
        jp: "グリモCS全9大会連続ベスト4以上の超安定テーマ！《プレアデス》＋《安全地帯》＆《デモンズ・チェーン》の無敵ロック",
        en: "2nd Place Grimoire CS: Constellar Pleiades + Safe Zone & Fiendish Chain Bounce Engine",
        ch: "Grimoire CS连续9届四强以上的超稳霸主！昂星团配合安全地带与恶魔之链的绝妙弹卡连携",
        kr: "그리모 CS 9회 연속 4강 이상 초안정 테마! 프레아데스 + 안전지대·데먼즈 체인 바운스 콤보",
        es: "Subcampeón en Grimoire CS: Pléyades + Zona Segura y Cadena Demoníaca en bucle infinito",
      },
      overview: {
        jp: "第8回グリモCSで準優勝を果たし、同CS全9大会連続ベスト4以上という驚異の安定感を誇るセイクリッド（ルシア・ウロボロス選手）。《炎舞－「天璣」》×3で《セイクリッド・カウスト》と《暗炎星－ユウシ》をサーチし、《セイクリッド・プレアデス》のフリーチェーンバウンスと《安全地帯》×2・《デモンズ・チェーン》×2を組み合わせて相手を完封します。",
        en: "2nd Place at 8th Grimoire CS (pilot: Lucia Ouroboros), extending Constellar's streak of 9 consecutive Top 4s. Pairs 3 Tenki (searching Kaus & Bear) with Constellar Pleiades, 2 Safe Zone, and 2 Fiendish Chain for devastating bounce synergies.",
        ch: "ルシア・ウロボロス选手在第8回Grimoire CS斩获亚军的星圣构筑（星圣在该赛事连续9届打入四强）。3天玑检索草帽星与暗炎星熊，星圣昂星团搭配安全地带与恶魔之链掌控全场。",
        kr: "제8회 그리모 CS 준우승 루시아 우로보로스 선수의 세이크리드. 염무-천기 3장으로 카우스트·유우시를 서치하고 프레아데스 + 안전지대 2·데먼즈 체인 2로 상대를 봉쇄합니다.",
        es: "Subcampeón del 8.º Grimoire CS (piloto: Lucia Ouroboros). Combina 3 Tenki con Constellar Pléyades, 2 Zona Segura y 2 Cadena Demoníaca para reciclar interrupciones y eliminar amenazas.",
      },
      strengths: {
        jp: [
          "《セイクリッド・プレアデス》＋《安全地帯》のコンボで相手モンスターを確定破壊しつつ自軍を完全保護",
          "《セイクリッド・ソンブレス》×3による中盤以降の1枚エクシーズリカバリー力",
          "《サイクロン》×3・《ナイト・ショット》×3・《禁じられた聖槍》×3で着地を通す力が非常に高い",
        ],
        en: [
          "Pleiades bouncing opponent-attached Safe Zone destroys their monster; bouncing Fiendish Chain recycles it",
          "3 Constellar Sombre guarantee effortless mid-game 1-card Xyz comebacks",
          "3 MST, 3 Night Beam, and 3 Forbidden Lance force Pleiades through any backrow",
        ],
        ch: [
          "昂星团弹回装备在对手怪兽上的安全地带即可直接破坏，弹恶魔之链则能循环再用",
          "3张星圣牛宿二提供极强的中后期单卡超量续航",
          "3旋风+3夜摄+3圣枪确保昂星团稳妥落地",
        ],
        kr: [
          "프레아데스로 상대에게 장착된 안전지대를 바운스해 확정 파괴, 데먼즈 체인은 재활용",
          "솜브레스 3장의 압도적 중후반 1핸드 엑시즈 복구력",
          "3싸이크론·3나이트 샷·3성창으로 프레아데스 착지 보장",
        ],
        es: [
          "Pléyades devolviendo Zona Segura destruye al monstruo rival; con Cadena Demoníaca la recicla",
          "3 Constellar Sombre aseguran remontadas de 1 carta en juego medio",
          "3 Tifón, 3 Rayo Nocturno y 3 Lanza Prohibida aseguran la jugada",
        ],
      },
      weaknesses: {
        jp: [
          "《エフェクト・ヴェーラー》でポルクスやカウストを止められると展開が止まりやすい",
        ],
        en: [
          "Effect Veiler on Pollux or Kaus can stall early Xyz lines",
        ],
        ch: [
          "北河二与草帽星较惧怕效果遮蒙者",
        ],
        kr: [
          "폴룩스·카우스트에 맞는 이펙트 뵐러 케어 필요",
        ],
        es: [
          "Ocultador de Efectos sobre Pollux o Kaus puede frenar la invocación inicial",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "プレアデス＋安全地帯（or デモンズ・チェーン）→ 毎ターン除去＆再利用",
            en: "Pleiades + Safe Zone / Fiendish Chain → Removal & Infinite Reuse",
            ch: "昂星团 + 安全地带 / 恶魔之链 → 解怪与循环复用",
            kr: "프레아데스 + 안전지대 / 데먼즈 체인 → 파괴 & 무한 재활용",
            es: "Pléyades + Zona Segura / Cadena Demoníaca → Destrucción y Reciclaje",
          },
          steps: {
            jp: "相手モンスターに《安全地帯》を発動し、チェーンして《セイクリッド・プレアデス》でその《安全地帯》を手札に戻すと相手モンスターが即破壊される。《デモンズ・チェーン》を戻せば何度でもモンスター効果を止められる。",
            en: "Target an opponent's monster with Safe Zone and bounce Safe Zone back with Pleiades to destroy their monster instantly—or bounce Fiendish Chain to reuse it every turn.",
            ch: "对对手怪兽发动安全地带并用昂星团弹回安全地带即可直接炸怪；弹回恶魔之链则可反复封锁怪兽效果。",
            kr: "상대 몬스터에게 안전지대를 발동하고 프레아데스로 안전지대를 패로 되돌려 확정 파괴, 데먼즈 체인은 회수해 재사용합니다.",
            es: "Activa Zona Segura en un monstruo rival y devuélvela con Pléyades para destruirlo al instante, o recicla Cadena Demoníaca cada turno.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "ヴェルズ / 4軸炎星", en: "Evilswarm / Fire Fist", ch: "入魔 / 4轴炎星", kr: "벨즈 / 4축 염성", es: "Evilswarm / Fire Fist" },
          rating: "Favored",
          note: {
            jp: "準決勝で予選無敗のヴェルズに2-0勝利！ランク4の《セイクリッド・オメガ》や《輝光子パラディオス》がオピオンを完璧に捌く。",
            en: "Beat undefeated Evilswarm 2-0 in Semifinals—Constellar Omega and Starliege Paladynamo easily beat Ophion.",
            ch: "半决赛2-0击败预选全胜入魔！星圣欧米茄与辉光子帕拉迪奥斯轻松突破龙祖。",
            kr: "준결승에서 예선 전승 벨즈를 2-0 완파! 오메가와 팔라디오스가 오피온을 완벽 돌파.",
            es: "Venció 2-0 a Evilswarm invicto en Semifinales gracias a Omega y Paladynamo.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("セイクリッド・ポルクス", "Constellar Pollux", 3, "星圣·北河二"),
          c("セイクリッド・グレディ", "Constellar Algiedi", 3, "星圣·牛宿一"),
          c("セイクリッド・カウスト", "Constellar Kaus", 3, "星圣·草帽星"),
          c("セイクリッド・ソンブレス", "Constellar Sombre", 3, "星圣·牛宿二"),
          c("エフェクト・ヴェーラー", "Effect Veiler", 3, "效果遮蒙者"),
          c("オネスト", "Honest", 1, "欧尼斯特"),
          c("暗炎星－ユウシ", "Brotherhood of the Fire Fist - Bear", 1, "暗炎星-熊志"),
          c("ライオウ", "Thunder King Rai-Oh", 1, "雷王"),
        ],
        spells: [
          c("サイクロン", "Mystical Space Typhoon", 3, "旋风"),
          c("ナイト・ショット", "Night Beam", 3, "夜摄"),
          c("禁じられた聖槍", "Forbidden Lance", 3, "禁忌的圣枪"),
          c("炎舞－「天璣」", "Fire Formation - Tenki", 3, "炎舞-「天玑」"),
          c("増援", "Reinforcement of the Army", 1, "增援"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("大嵐", "Heavy Storm", 1, "大岚"),
        ],
        traps: [
          c("安全地帯", "Safe Zone", 2, "安全地带"),
          c("デモンズ・チェーン", "Fiendish Chain", 2, "恶魔之链"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("リビングデッドの呼び声", "Call of the Haunted", 1, "活死人的呼声"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
        ],
        extra: [
          c("セイクリッド・プレアデス", "Constellar Pleiades", 2, "星圣·昂星团"),
          c("セイクリッド・トレミスM7", "Constellar Ptolemy M7", 2, "星圣神龙 托勒密星团M7"),
          c("セイクリッド・オメガ", "Constellar Omega", 1, "星圣·欧米茄"),
          c("セイクリッド・ビーハイブ", "Constellar Praesepe", 1, "星圣·鬼星团"),
          c("迅雷の騎士ガイアドラグーン", "Gaia Dragon, the Thunder Charger", 1, "迅雷之骑士 盖亚龙骑士"),
          c("No.61 ヴォルカザウルス", "Number 61: Volcasaurus", 1, "No.61 火山恐龙"),
          c("H-C エクスカリバー", "Heroic Champion - Excalibur", 1, "英豪冠军 断钢剑王"),
          c("発条装攻ゼンマイオー", "Wind-Up Arsenal Zenmaioh", 1, "发条装攻 发条王"),
          c("No.50 ブラック・コーン号", "Number 50: Blackship of Corn", 1, "No.50 黑玉米号"),
          c("ガガガガンマン", "Gagaga Cowboy", 1, "我我我枪手"),
          c("No.106 巨岩掌ジャイアント・ハンド", "Number 106: Giant Hand", 1, "No.106 巨岩掌 巨手"),
          c("輝光子パラディオス", "Starliege Paladynamo", 1, "辉光子 帕拉迪奥斯"),
          c("No.16 色の支配者ショック・ルーラー", "Number 16: Shock Master", 1, "No.16 色之支配者"),
        ],
        side: [
          c("エレクトリック・ワーム", "Electric Virus", 1, "电虫"),
          c("スカル・マイスター", "Skull Meister", 2, "骷髅大王"),
          c("増殖するG", "Maxx \"C\"", 1, "增殖的G"),
          c("D.D.クロウ", "D.D. Crow", 1, "D.D.乌鸦"),
          c("聖なるあかり", "Consecrated Light", 2, "神圣之光"),
          c("フォトン・スラッシャー", "Photon Thrasher", 1, "光子斩击者"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("ツイスター", "Twister", 1, "龙卷"),
          c("転生の予言", "The Transmigration Prophecy", 1, "转生的预言"),
          c("強制脱出装置", "Compulsory Evacuation Device", 1, "强制脱出装置"),
          c("オーバースペック", "Overworked", 1, "超载"),
          c("ソウルドレイン", "Soul Drain", 1, "灵魂抽取"),
          c("暗闇を吸い込むマジック・ミラー", "Shadow-Imprisoning Mirror", 1, "吸收暗之魔镜"),
        ],
      },
    },
    {
      slug: "evilswarm-grimoire-cs-8th-top4",
      tier: "Tier 1",
      difficulty: 2,
      accentColor: "from-slate-700 to-indigo-800",
      tournamentResult: {
        placement: "ベスト4",
        placementLocalized: PLACEMENT_TOP4,
        tournamentName: "第8回グリモCS（予選4勝0敗・唯一の全勝1位通過）",
        date: "2026/11/29",
        pilot: "藍染惣右介",
        sourceUrl: "https://note.com/grimoire_cs/n/nb944cedf89e6",
        mainCount: 42,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "ヴェルズ（予選全勝1位・オピオン3積型）",
        en: "Evilswarm — Undefeated Swiss 1st (Grimoire CS Top 4)",
        ch: "入魔（第8回Grimoire CS预选全胜第1 / 四强）",
        kr: "벨즈·예선 전승 1위 (제8회 그리모 CS 4강)",
        es: "Horda de Maldad (Invicto Suizo / Top 4 Grimoire CS)",
      },
      tagline: {
        jp: "予選4勝0敗の唯一全勝1位通過！《ヴェルズ・オピオン》×3＋《侵略の汎発感染》×2＋《ヴェーラー》×3の鉄壁メタビート",
        en: "Sole Undefeated Swiss 1st (4-0): 3 Evilswarm Ophion + 2 Infestation Pandemic + 3 Effect Veiler",
        ch: "预选4胜0负唯一全胜第1！3张入魔龙祖+2张泛发感染+3张效果遮蒙者的铁壁压制",
        kr: "예선 4승 0패 유일 전승 1위! 벨즈 오피온 3장 + 범발감염 2장 + 뵐러 3장의 철벽 메타 비트",
        es: "Único invicto en Suizo (4-0): 3 Horda de Maldad Ofión + 2 Pandemia + 3 Ocultador de Efectos",
      },
      overview: {
        jp: "第8回グリモCSで予選4勝0敗（水精鱗・セイクリッド2-0・4軸炎星2-0）の圧倒的成績で1位通過した藍染惣右介選手のヴェルズ。《レスキューラビット》×2と下級ヴェルズ群から先攻《ヴェルズ・オピオン》を確実に立て、《侵略の汎発感染》で魔法・罠耐性を付与。ピン採用の《オランタ》《ケットス》を《侵略の侵喰感染》で状況別にサーチできる職人構築です。",
        en: "Sole 4-0 Swiss 1st Place at 8th Grimoire CS (beating Mermail, Constellar 2-0, and Fire Fist 2-0). Pairs 3 Ophion + 2 Infestation Pandemic + 3 Main-Deck Effect Veiler with toolbox 1-ofs (O'lantern & Ketos) searchable via Infestation Infection.",
        ch: "第8回Grimoire CS预选唯一全胜第一（4-0）的入魔构筑。救援兔与下级入魔稳定先攻出龙祖并检索泛发感染，单卡投入的オランタ与ケットス可通过侵蚀感染按需检索，细节拉满。",
        kr: "제8회 그리모 CS 예선 유일 전승 1위(4승 0패). 레스큐 래빗과 하급 벨즈로 오피온을 안정적으로 세우고 범발감염으로 보호, 오란타·케토스 핀 채용으로 대응 폭을 넓혔습니다.",
        es: "Único 4-0 en ronda suiza del 8.º Grimoire CS. Combina 3 Ofión + 2 Pandemia + 3 Ocultador con objetivos técnicos (O'lantern y Ketos) buscables con Infección.",
      },
      strengths: {
        jp: [
          "《ヴェルズ・オピオン》1体で水精鱗・白インフェルニティ・カオスドラゴンの高レベル展開を完封",
          "《侵略の汎発感染》が《大嵐》や除去罠からオピオンを守り切る",
          "《ヴェルズ・サンダーバード》×3の自己除外による罠回避＆打点1950の継戦力",
        ],
        en: [
          "Evilswarm Ophion single-handedly shuts down Mermail, Infernity, and Chaos Dragon",
          "Infestation Pandemic makes Ophion immune to Spells/Traps including Heavy Storm & Dark Hole",
          "3 Evilswarm Thunderbird dodge traps effortlessly while pressuring at 1950 ATK",
        ],
        ch: [
          "入魔龙祖单卡封杀水精鳞、白永火与混沌龙的高星特召",
          "泛发感染让龙祖免疫大岚、黑洞与一切红坑",
          "3张入魔雷鸟自行除外躲坑，1950打点持续施压",
        ],
        kr: [
          "벨즈 오피온 하나로 머메일·인페르니티의 고레벨 전개를 완전 봉쇄",
          "범발감염으로 태풍·블랙홀·제거 함정에서 완벽 보호",
          "벨즈 썬더버드 3장의 회피 능력과 1950 타점 지속력",
        ],
        es: [
          "Ofión frena por sí solo a Mermail, Infernity y Dragón del Caos",
          "Pandemia de Infestación protege a Ofión de Mágicas y Trampas",
          "3 Pájaro del Trueno esquivan trampas con facilidad a 1950 ATK",
        ],
      },
      weaknesses: {
        jp: [
          "ランク4主体のセイクリッドや4軸炎星相手にはオピオンの特召封じが効きにくいため、バハムートや罠の使い分けが重要",
        ],
        en: [
          "Ophion's Level 5+ lock does not stop Rank 4 decks (Constellar, Fire Fist)—rely on Bahamut and traps",
        ],
        ch: [
          "面对纯R4体系（星圣、4轴炎星）时龙祖封锁无效，需善用入魔巴哈姆特与红坑",
        ],
        kr: [
          "세이크리드·4축 염성 같은 랭크 4 덱 상대로는 바하무트와 함정 운용이 중요",
        ],
        es: [
          "Contra decks Rango 4 (Constellar, Fire Fist), apóyate en Bahamut y trampas",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "カストル（or ラビット）→ オピオン＋汎発感染サーチの鉄板初動",
            en: "Castor or Rescue Rabbit → Turn-1 Ophion + Search Pandemic",
            ch: "北河二 / 救援兔 → 先攻龙祖检索泛发感染",
            kr: "카스토르 / 래빗 → 선공 오피온 + 범발감염 서치",
            es: "Castor o Conejo → Ofión Turno 1 + Buscar Pandemia",
          },
          steps: {
            jp: "《レスキューラビット》または《ヴェルズ・カストル》＋下級ヴェルズから即座に《ヴェルズ・オピオン》をエクシーズ召喚し、《侵略の汎発感染》をサーチして伏せる。以降は《エフェクト・ヴェーラー》×3と罠で相手のランク4突破を封じる。",
            en: "Overlay into Ophion via Rescue Rabbit or Castor + Evilswarm, search Infestation Pandemic, and back it up with 3 Effect Veiler and backrow.",
            ch: "救援兔或入魔北河二稳定一卡/两卡叠放入魔龙祖，检索泛发感染盖放，辅以手坑与红坑锁死全场。",
            kr: "래빗이나 카스토르로 즉시 오피온을 세우고 범발감염을 서치해 뵐러·함정으로 굳힙니다.",
            es: "Invoca Ofión con Conejo o Castor, busca Pandemia y respalda con Ocultador de Efectos y trampas.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "純海皇水精鱗 / 白インフェルニティ", en: "Mermail / Infernity", ch: "海皇水精鳞 / 白永火", kr: "머메일 / 인페르니티", es: "Mermail / Infernity" },
          rating: "Favored",
          note: {
            jp: "先攻オピオン＋汎発感染で相手の最大値を完全に封殺できる。",
            en: "Turn-1 Ophion + Pandemic completely neutralizes their ceiling.",
            ch: "先攻龙祖配泛发感染直接封死对手上限。",
            kr: "선공 오피온 + 범발감염으로 상대 고점을 원천 차단.",
            es: "Ofión + Pandemia en Turno 1 anulan por completo su techo de poder.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("ダーク・アームド・ドラゴン", "Dark Armed Dragon", 1, "暗黑武装龙"),
          c("ヴェルズ・カストル", "Evilswarm Castor", 3, "入魔·北河二"),
          c("ヴェルズ・サラマンドラ", "Evilswarm Salamandra", 3, "入魔·火蜥蜴"),
          c("ヴェルズ・サンダーバード", "Evilswarm Thunderbird", 3, "入魔·雷鸟"),
          c("ヴェルズ・マンドラゴ", "Evilswarm Mandragora", 3, "入魔·曼德拉草"),
          c("ヴェルズ・ヘリオロープ", "Evilswarm Heliotrope", 3, "入魔·血石"),
          c("ヴェルズ・オランタ", "Evilswarm O'lantern", 1, "入魔·鬼火"),
          c("ヴェルズ・ケットス", "Evilswarm Ketos", 1, "入魔·鲸鱼"),
          c("エフェクト・ヴェーラー", "Effect Veiler", 3, "效果遮蒙者"),
          c("レスキューラビット", "Rescue Rabbit", 2, "救援兔"),
        ],
        spells: [
          c("サイクロン", "Mystical Space Typhoon", 3, "旋风"),
          c("侵略の汎発感染", "Infestation Pandemic", 2, "侵略的泛发感染"),
          c("増援", "Reinforcement of the Army", 1, "增援"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("大嵐", "Heavy Storm", 1, "大岚"),
          c("月の書", "Book of Moon", 1, "月之书"),
        ],
        traps: [
          c("奈落の落とし穴", "Bottomless Trap Hole", 2, "奈落的落穴"),
          c("激流葬", "Torrential Tribute", 2, "激流葬"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("強制脱出装置", "Compulsory Evacuation Device", 2, "强制脱出装置"),
          c("侵略の侵喰感染", "Infestation Infection", 1, "侵略的侵蚀感染"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
        ],
        extra: [
          c("ヴェルズ・オピオン", "Evilswarm Ophion", 3, "入魔龙祖 俄菲翁"),
          c("ヴェルズ・ウロボロス", "Evilswarm Ouroboros", 1, "入魔邪龙 乌洛波洛斯"),
          c("ヴェルズ・バハムート", "Evilswarm Bahamut", 1, "入魔·巴哈姆特"),
          c("ヴェルズ・ナイトメア", "Evilswarm Nightmare", 1, "入魔梦魇"),
          c("スターダスト・ドラゴン", "Stardust Dragon", 1, "星尘龙"),
          c("A・O・J カタストル", "Ally of Justice Catastor", 1, "正义盟军 灾亡兽"),
          c("ガガガガンマン", "Gagaga Cowboy", 1, "我我我枪手"),
          c("No.106 巨岩掌ジャイアント・ハンド", "Number 106: Giant Hand", 1, "No.106 巨岩掌 巨手"),
          c("交響魔人マエストローク", "Maestroke the Symphony Djinn", 1, "交响魔人 剑击指挥"),
          c("ダイガスタ・エメラル", "Daigusto Emeral", 1, "大熏风骑士 翠玉"),
          c("ジェムナイト・パール", "Gem-Knight Pearl", 1, "宝石骑士·珍珠"),
          c("恐牙狼 ダイヤウルフ", "Diamond Dire Wolf", 1, "恐牙狼 钻石恐狼"),
          c("No.50 ブラック・コーン号", "Number 50: Blackship of Corn", 1, "No.50 黑玉米号"),
        ],
        side: [
          c("増殖するG", "Maxx \"C\"", 3, "增殖的G"),
          c("スカル・マイスター", "Skull Meister", 3, "骷髅大王"),
          c("禁じられた聖槍", "Forbidden Lance", 3, "禁忌的圣枪"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("次元の裂け目", "Dimensional Fissure", 1, "次元裂缝"),
          c("闇の護封剣", "Swords of Concealing Light", 2, "暗之护封剑"),
          c("魔のデッキ破壊ウイルス", "Deck Devastation Virus", 1, "魔之卡组破坏病毒"),
          c("砂塵の大竜巻", "Dust Tornado", 1, "沙尘之大龙卷"),
        ],
      },
    },
    {
      slug: "fire-fist-4axis-grimoire-cs-8th-top4",
      tier: "Tier 1",
      difficulty: 2,
      accentColor: "from-red-500 to-orange-600",
      tournamentResult: {
        placement: "ベスト4",
        placementLocalized: PLACEMENT_TOP4,
        tournamentName: "第8回グリモCS（予選3勝1敗・2位通過）",
        date: "2026/11/29",
        pilot: "ガロス",
        sourceUrl: "https://note.com/grimoire_cs/n/nb944cedf89e6",
        mainCount: 41,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "4軸炎星（兎ワーウルフ・ソウコ型）",
        en: "4-Axis Fire Fist — Rabbit Warwolf (Grimoire CS Top 4)",
        ch: "兔狼4轴炎星（第8回Grimoire CS预选第2 / 四强）",
        kr: "4축 염성·래빗 워울프형 (제8회 그리모 CS 4강)",
        es: "Puño de Fuego 4-Axis (Top 4 Grimoire CS)",
      },
      tagline: {
        jp: "《レスキューラビット》→《魁炎星王－ソウコ》＆ユウシ・エンショウの盤面破壊連打で予選2位通過した4軸炎星",
        en: "Top 4 Grimoire CS (Swiss 2nd): Rescue Rabbit → Tiger King + Bear/Gorilla Advantage Machine",
        ch: "救援兔直出魁炎星王宗虎，配合熊志与猿胜持续炸场赚卡的Grimoire CS预选第2四强卡表",
        kr: "레스큐 래빗 → 괴염성왕 소우코 & 유우시·엔쇼 연속 파괴로 예선 2위 통과한 4축 염성",
        es: "Top 4 Grimoire CS (2.º Suizo): Conejo → Rey Tigre + Oso y Gorila imparables en ventaja",
      },
      overview: {
        jp: "第8回グリモCSで予選2位通過・ベスト4に入賞したガロス選手の4軸炎星。《レスキューラビット》×2＋《ジェネティック・ワーウルフ》×3から獣戦士族ランク4《魁炎星王－ソウコ》を即座にエクシーズ召喚して炎舞をセット。《暗炎星－ユウシ》×3・《勇炎星－エンショウ》×3・《微炎星－リュウシシン》×3が毎ターン相手の前衛・後衛を割りながらアドバンテージ差を広げます。",
        en: "Top 4 at 8th Grimoire CS (pilot: Garos, 2nd in Swiss). Combines 2 Rescue Rabbit + 3 Gene-Warped Warwolf for instant Brotherhood of the Fire Fist - Tiger King, backed by 3 Bear, 3 Gorilla, 3 Dragon, and 6 backrow removal spells.",
        ch: "第8回Grimoire CS预选第2名・四强ガロス选手的4轴炎星。救援兔+基因狼人一卡出魁炎星王宗虎检索炎舞，熊志、猿胜与龙史进每回合稳定炸卡赚差，中速压制力极强。",
        kr: "제8회 그리모 CS 예선 2위·4강 가로스 선수의 4축 염성. 레스큐 래빗 + 제네틱 워울프로 즉시 소우코를 세우고 유우시·엔쇼·류시신이 매 턴 전후열을 파괴하며 아드 차이를 벌립니다.",
        es: "Top 4 del 8.º Grimoire CS (piloto: Garos). Combina 2 Conejo + 3 Hombre Lobo Genético hacia Rey Tigre instantáneo, respaldado por 3 Oso, 3 Gorila, 3 Dragón y 6 cartas anti-backrow.",
      },
      strengths: {
        jp: [
          "《レスキューラビット》1枚から《魁炎星王－ソウコ》＋《炎舞－「天璣」》セットの圧倒的初動",
          "《暗炎星－ユウシ》×3と《勇炎星－エンショウ》×3が戦闘ダメージを通すたびに炎舞を増殖",
          "《炎舞－「天セン」》×2によるダメージステップの打点800〜1000上昇がコンバットを完全制圧",
        ],
        en: [
          "1-card Rescue Rabbit → Tiger King + free Fire Formation - Tenki from Deck",
          "3 Bear + 3 Gorilla clear Monsters and Backrow while snowballing Fire Formations",
          "2 Fire Formation - Tensen dominate Damage Step combat math",
        ],
        ch: [
          "单卡救援兔直出魁炎星王宗虎免费从卡组盖放炎舞",
          "3熊志+3猿胜兼顾炸怪与拆后场，炎舞资源滚雪球",
          "2张炎舞-天璇在伤害步骤提供高额攻防逆转",
        ],
        kr: [
          "원핸드 레스큐 래빗 → 소우코 + 덱에서 염무 직접 세트",
          "유우시 3·엔쇼 3이 전후열 파괴와 염무 수급을 동시에 수행",
          "염무-천선 2장으로 데미지 스텝 전투 완벽 장악",
        ],
        es: [
          "Conejo de 1 carta → Rey Tigre + Tenki gratis desde el Deck",
          "3 Oso + 3 Gorila limpian monstruos y trampas generando más Formaciones",
          "2 Formación de Fuego - Tensen dominan cada combate en Damage Step",
        ],
      },
      weaknesses: {
        jp: [
          "魔法・罠ゾーンを炎舞で埋めすぎると罠やサイクロンを伏せる枠が窮屈になりやすい",
        ],
        en: [
          "Manage your Spell/Trap zones carefully so Fire Formations do not clog defensive backrow",
        ],
        ch: [
          "需合理管理后场格子，避免过多永续炎舞卡死红坑位置",
        ],
        kr: [
          "영속 염무로 마함 존이 막히지 않도록 슬롯 관리가 중요",
        ],
        es: [
          "Gestiona bien tus zonas de Mágicas y Trampas para no quedarte sin espacio",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "ラビット → ワーウルフ×2 → 魁炎星王－ソウコ＆天璣サーチ",
            en: "Rescue Rabbit → 2x Warwolf → Tiger King + Set Tenki",
            ch: "救援兔 → 双基因狼人 → 魁炎星王宗虎盖天玑",
            kr: "래빗 → 워울프×2 → 괴염성왕 소우코 & 천기 세트",
            es: "Conejo → 2x Hombre Lobo → Rey Tigre + Colocar Tenki",
          },
          steps: {
            jp: "《レスキューラビット》から打点2000の《ジェネティック・ワーウルフ》2体を並べて《魁炎星王－ソウコ》をエクシーズ召喚。効果で《炎舞－「天璣」》をセットして次ターンのユウシ・エンショウを確保しつつ、相手モンスター効果を全体無効化する。",
            en: "Banish Rabbit for 2 Warwolves into Tiger King, set Tenki directly from Deck, and use Tiger King's effect to negate all non-Beast-Warrior effects on the field.",
            ch: "救援兔拉两只基因狼人叠放魁炎星王宗虎，直接从卡组盖放天玑，并在必要时全场无效非兽战士怪兽效果。",
            kr: "래빗으로 워울프 2장을 불러 소우코를 세우고 천기를 세트, 필요 시 비야수전사 효과를 전체 무효화합니다.",
            es: "Destierra Conejo para 2 Hombres Lobo en Rey Tigre, coloca Tenki desde el Deck y niega efectos rivales en campo.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "ヴェルズ / ゼンマイ", en: "Evilswarm / Wind-Up", ch: "入魔 / 发条", kr: "벨즈 / 태엽", es: "Evilswarm / Wind-Up" },
          rating: "Favored",
          note: {
            jp: "オピオンの効果を受けず、ソウコの全体無効＋天センの打点上昇で真っ向勝負に極めて強い。",
            en: "Ignores Ophion's lock and crushes combat with Tiger King + Tensen.",
            ch: "完全无视龙祖封锁，依靠宗虎全场无效与天璇打点正面碾压。",
            kr: "오피온 록을 무시하며 소우코 무효 + 천선 타점으로 정면 승부 우위.",
            es: "Ignora el bloqueo de Ofión y aplasta en combate con Rey Tigre + Tensen.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("微炎星－リュウシシン", "Brotherhood of the Fire Fist - Dragon", 3, "微炎星-龙史进"),
          c("暗炎星－ユウシ", "Brotherhood of the Fire Fist - Bear", 3, "暗炎星-熊志"),
          c("勇炎星－エンショウ", "Brotherhood of the Fire Fist - Gorilla", 3, "勇炎星-猿胜"),
          c("ジェネティック・ワーウルフ", "Gene-Warped Warwolf", 3, "基因狼人"),
          c("レスキューラビット", "Rescue Rabbit", 2, "救援兔"),
        ],
        spells: [
          c("サイクロン", "Mystical Space Typhoon", 3, "旋风"),
          c("禁じられた聖槍", "Forbidden Lance", 3, "禁忌的圣枪"),
          c("炎舞－「天璣」", "Fire Formation - Tenki", 3, "炎舞-「天玑」"),
          c("強欲で謙虚な壺", "Pot of Duality", 2, "强欲而谦虚之壶"),
          c("ナイト・ショット", "Night Beam", 2, "夜摄"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("月の書", "Book of Moon", 1, "月之书"),
          c("炎舞－「天枢」", "Fire Formation - Tensu", 1, "炎舞-「天枢」"),
          c("大嵐", "Heavy Storm", 1, "大岚"),
        ],
        traps: [
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("強制脱出装置", "Compulsory Evacuation Device", 2, "强制脱出装置"),
          c("奈落の落とし穴", "Bottomless Trap Hole", 2, "奈落的落穴"),
          c("炎舞－「天セン」", "Fire Formation - Tensen", 2, "炎舞-「天璇」"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
          c("炎舞－「天権」", "Fire Formation - Tenken", 1, "炎舞-「天权」"),
        ],
        extra: [
          c("魁炎星王－ソウコ", "Brotherhood of the Fire Fist - Tiger King", 2, "魁炎星王-宗虎"),
          c("ヴェルズ・ウロボロス", "Evilswarm Ouroboros", 1, "入魔邪龙 乌洛波洛斯"),
          c("発条装攻ゼンマイオー", "Wind-Up Arsenal Zenmaioh", 1, "发条装攻 发条王"),
          c("ジェムナイト・パール", "Gem-Knight Pearl", 1, "宝石骑士·珍珠"),
          c("CNo.39 希望皇ホープレイ", "Number C39: Utopia Ray", 1, "CNo.39 希望皇 霍普雷"),
          c("No.50 ブラック・コーン号", "Number 50: Blackship of Corn", 1, "No.50 黑玉米号"),
          c("No.106 巨岩掌ジャイアント・ハンド", "Number 106: Giant Hand", 1, "No.106 巨岩掌 巨手"),
          c("交響魔人マエストローク", "Maestroke the Symphony Djinn", 1, "交响魔人 剑击指挥"),
          c("恐牙狼 ダイヤウルフ", "Diamond Dire Wolf", 1, "恐牙狼 钻石恐狼"),
          c("イビリチュア・メロウガイスト", "Evigishki Merrowgeist", 1, "邪遗式人鱼风灵"),
          c("No.16 色の支配者ショック・ルーラー", "Number 16: Shock Master", 1, "No.16 色之支配者"),
          c("ガガガガンマン", "Gagaga Cowboy", 1, "我我我枪手"),
          c("ダイガスタ・エメラル", "Daigusto Emeral", 1, "大熏风骑士 翠玉"),
          c("No.39 希望皇ホープ", "Number 39: Utopia", 1, "No.39 希望皇 霍普"),
        ],
        side: [
          c("増殖するG", "Maxx \"C\"", 2, "增殖的G"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("精神操作", "Mind Control", 1, "精神操作"),
          c("次元の裂け目", "Dimensional Fissure", 2, "次元裂缝"),
          c("マインドクラッシュ", "Mind Crush", 2, "精神污染"),
          c("次元幽閉", "Dimensional Prison", 2, "次元幽闭"),
          c("ブレイクスルー・スキル", "Breakthrough Skill", 2, "突破技能"),
          c("連鎖除外", "Chain Disappearance", 3, "连锁除外"),
        ],
      },
    },
    {
      "slug": "alive-hero-neppatei-mini6-1st",
      "tier": "Tier 2",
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
        "tournamentName": "第6回熱波亭mini-LIMITED-",
        "date": "2026/05/09",
        "pilot": "SASA",
        "sourceUrl": "https://ygo1103.genexlab.yorunotsuzuki.com/1209/recipes/neppa-c7bee6360cce",
        "mainCount": 40,
        "extraCount": 15,
        "sideCount": 15
      },
      "name": {
        "jp": "アライブHERO（熱波亭mini優勝）",
        "en": "Alive HERO (Neppatei mini 1st)",
        "ch": "复活英雄（热波亭mini冠军）",
        "kr": "어라이브 히어로 (열파정 mini 우승)",
        "es": "HERO Alive (1.º Neppatei mini)"
      },
      "tagline": {
        "jp": "ヒーローアライブからランク4を高速展開する超攻撃型HERO。熱波亭miniを制したSASA選手の構築",
        "en": "Hyper-aggressive HERO that rushes Rank 4s off A Hero Lives: SASA's winning Neppatei mini list",
        "ch": "由复活英雄快速展开超量阶级4的超攻击型英雄：SASA选手的热波亭mini冠军构筑",
        "kr": "히어로 어라이브에서 랭크4를 빠르게 전개하는 초공격형. SASA 선수의 열파정 mini 우승 구축",
        "es": "HERO ultra ofensivo que despliega Rangos 4 con A Hero Lives: lista campeona de SASA en Neppatei mini"
      },
      "overview": {
        "jp": "第6回熱波亭mini-LIMITED-（2026/05/09）で優勝したSASA選手のアライブHERO。《ヒーローアライブ》から《E・HERO エアーマン》《バブルマン》を並べ、《機甲忍者ブレード・ハート》《H－C エクスカリバー》などの攻撃的なランク4を高速展開してライフを削り切ります。《ミラクル・フュージョン》3枚と《サイクロン》《ナイト・ショット》で盤面にも干渉でき、サイドには《超融合》《R－ライトジャスティス》を各3枚用意しています。",
        "en": "Piloted by SASA to 1st Place at the 6th Neppatei mini -LIMITED- (2026/05/09). A Hero Lives lines up Stratos and Bubbleman, then high-speed Rank 4s like Blade Armor Ninja and H-C Excalibur finish the opponent. 3 Miracle Fusion plus Mystical Space Typhoon and Night Shot handle the board, and 3 Super Polymerization and 3 R-Righteous Justice sit in the Side.",
        "ch": "SASA选手夺得第6届热波亭mini-LIMITED-（2026/05/09）冠军的复活英雄。由英雄复活叫出空中侠与泡沫人，再快速展开机甲忍者刃心、H-C 神剑等攻击型阶级4削光生命；3张奇迹融合配合旋风与夜间射击干涉场面，副卡有超融合与R-正义之光各3张。",
        "kr": "제6회 열파정 mini-LIMITED-(2026/05/09) 우승 SASA 선수의 어라이브 히어로. 히어로 어라이브로 에어맨·버블맨을 깔고 블레이드 하트·엑스칼리버 등 랭크4를 빠르게 전개해 라이프를 깎습니다. 사이드에 초융합·R-라이트 저스티스 각 3장.",
        "es": "Lista de SASA, campeón del 6.º Neppatei mini -LIMITED- (2026/05/09). A Hero Lives despliega a Stratos y Bubbleman y los Rangos 4 como Blade Armor Ninja rematan; Fusión Milagrosa ×3, Tifón y Night Shot controlan el campo, con Súper Polimerización y R-Righteous Justice ×3 en el Side."
      },
      "strengths": {
        "jp": [
          "《ヒーローアライブ》1枚から一気にゲームを終わらせるキルスピード",
          "ランク4エクシーズが豊富で、状況に合わせて展開を選べる",
          "《サイクロン》3枚・《ナイト・ショット》3枚でバックの対処も万全"
        ],
        "en": [
          "Kill speed that can end the game from a single A Hero Lives",
          "Plenty of Rank 4 Xyz options to fit the situation",
          "3 MST and 3 Night Shot keep backrow under control"
        ],
        "ch": [
          "仅靠1张英雄复活就能迅速终结对局",
          "阶级4超量选择丰富，可视情况展开",
          "3旋风与3夜间射击保证后场处理"
        ],
        "kr": [
          "히어로 어라이브 1장으로 순식간에 게임 종결",
          "랭크4 엑시즈가 풍부해 상황별 전개 선택",
          "사이클론·나이트 샷 각 3장으로 백 처리 완비"
        ],
        "es": [
          "Velocidad para cerrar el duelo con un solo A Hero Lives",
          "Muchos Xyz de Rango 4 para cada situación",
          "Tifón y Night Shot ×3 controlan el backrow"
        ]
      },
      "weaknesses": {
        "jp": [
          "《ヴェルズ・オピオン》に《ミラクル・フュージョン》を封じられる（ランク4で処理は可能）",
          "ライフを削る構築のため、長期戦では息切れしやすい"
        ],
        "en": [
          "Evilswarm Ophion can shut off Miracle Fusion (though Rank 4s can remove it)",
          "As a life-burning build, it can run out of steam in long games"
        ],
        "ch": [
          "赫尔斯·欧菲昂会封锁奇迹融合（但可用阶级4处理）",
          "构筑偏向削血，长期战容易后劲不足"
        ],
        "kr": [
          "벨즈 오피온에 미라클 퓨전이 봉쇄됨(랭크4로 처리 가능)",
          "라이프를 깎는 구축이라 장기전에 약함"
        ],
        "es": [
          "Ophion bloquea Fusión Milagrosa (los Rangos 4 lo resuelven)",
          "Es un mazo de ritmo corto y flaquea en partidas largas"
        ]
      },
      "keyCombos": [
        {
          "title": {
            "jp": "ヒーローアライブ → ランク4展開",
            "en": "A Hero Lives → Rank 4 Rush",
            "ch": "英雄复活 → 阶级4展开",
            "kr": "히어로 어라이브 → 랭크4 전개",
            "es": "A Hero Lives → Rush de Rango 4"
          },
          "steps": {
            "jp": "《ヒーローアライブ》でエアーマンを特殊召喚し、バブルマンなどを並べて《機甲忍者ブレード・ハート》や《H－C エクスカリバー》をエクシーズ召喚。《デュアルスパーク》や《ミラクル・フュージョン》で追撃し、相手のライフを一気に削ります。",
            "en": "Special Summon Stratos with A Hero Lives, add Bubbleman, then Xyz into Blade Armor Ninja or H-C Excalibur. Follow up with Dual Spark or Miracle Fusion to burn through the opponent's life points.",
            "ch": "用英雄复活特殊召唤空中侠，并列泡沫人等后超量召唤机甲忍者刃心或H-C 神剑，再用双重火花或奇迹融合追击，快速削光对手生命。",
            "kr": "히어로 어라이브로 에어맨을 소환, 버블맨 등을 깔고 블레이드 하트·엑스칼리버를 엑시즈 소환. 듀얼 스파크·미라클 퓨전으로 추격해 라이프를 깎습니다.",
            "es": "Invoca a Stratos con A Hero Lives, añade Bubbleman y haz Xyz de Blade Armor Ninja o H-C Excalibur; remata con Dual Spark o Fusión Milagrosa."
          }
        }
      ],
      "matchups": [
        {
          "opponent": {
            "jp": "ヴェルズ",
            "en": "Evilswarm",
            "ch": "赫尔斯",
            "kr": "벨즈",
            "es": "Evilswarm"
          },
          "rating": "Even",
          "note": {
            "jp": "オピオンはランク4（マエストローク等）で処理できる。",
            "en": "Ophion can be removed by Rank 4s such as Symphonic Maestroke.",
            "ch": "欧菲昂可由交响魔人等阶级4处理。",
            "kr": "오피온은 마에스트로크 등 랭크4로 처리 가능.",
            "es": "Ophion se resuelve con Rangos 4 como Maestroke."
          }
        },
        {
          "opponent": {
            "jp": "ガジェット",
            "en": "Gadget",
            "ch": "齿轮",
            "kr": "가젯",
            "es": "Gadget"
          },
          "rating": "Even",
          "note": {
            "jp": "展開速度で上回れるかが鍵。サイドの超融合で妨害。",
            "en": "The race depends on speed; Super Polymerization from the Side disrupts.",
            "ch": "取决于展开速度，可用副卡超融合干扰。",
            "kr": "전개 속도가 관건. 사이드 초융합으로 방해.",
            "es": "La velocidad decide; Súper Polimerización del Side interrumpe."
          }
        }
      ],
      "deckList": {
        "monsters": [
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
              "jp": "E・HERO アナザー・ネオス",
              "en": "Elemental HERO Neos Alius",
              "ch": "元素英雄 次新宇侠"
            },
            "count": 2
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
          },
          {
            "name": {
              "jp": "タスケナイト",
              "en": "Tasuke Knight",
              "ch": "タスケナイト"
            },
            "count": 1
          }
        ],
        "spells": [
          {
            "name": {
              "jp": "ヒーローアライブ",
              "en": "A Hero Lives",
              "ch": "ヒーローアライブ"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "E－エマージェンシーコール",
              "en": "E - Emergency Call",
              "ch": "E-紧急呼救"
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
              "jp": "死者蘇生",
              "en": "Monster Reborn",
              "ch": "死者苏生"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "大嵐",
              "en": "Heavy Storm",
              "ch": "大岚"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "サイクロン",
              "en": "Mystical Space Typhoon",
              "ch": "旋风"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "ナイト・ショット",
              "en": "Night Beam",
              "ch": "夜摄"
            },
            "count": 3
          },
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
              "jp": "おろかな埋葬",
              "en": "Foolish Burial",
              "ch": "愚蠢的埋葬"
            },
            "count": 1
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
              "jp": "デュアルスパーク",
              "en": "Gemini Spark",
              "ch": "二重电光"
            },
            "count": 3
          }
        ],
        "traps": [
          {
            "name": {
              "jp": "リビングデッドの呼び声",
              "en": "Call of the Haunted",
              "ch": "活死人的呼声"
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
              "jp": "神の警告",
              "en": "Solemn Warning",
              "ch": "神之警告"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "デモンズ・チェーン",
              "en": "Fiendish Chain",
              "ch": "恶魔之链"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "ヒーロー・ブラスト",
              "en": "Hero Blast",
              "ch": "英雄爆破"
            },
            "count": 1
          }
        ],
        "extra": [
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
              "jp": "E・HERO ガイア",
              "en": "Elemental HERO Gaia",
              "ch": "元素英雄 大地侠"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "H－C エクスカリバー",
              "en": "Heroic Champion - Excalibur",
              "ch": "英豪冠军 断钢剑王"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "機甲忍者ブレード・ハート",
              "en": "Blade Armor Ninja",
              "ch": "機甲忍者ブレード・ハート"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ラヴァルバル・チェイン",
              "en": "Lavalval Chain",
              "ch": "熔岩谷锁链龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ダイガスタ・エメラル",
              "en": "Daigusto Emeral",
              "ch": "大熏风骑士 翠玉"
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
              "jp": "交響魔人マエストローク",
              "en": "Maestroke the Symphony Djinn",
              "ch": "交响魔人 剑击指挥"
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
              "jp": "恐牙狼 ダイヤウルフ",
              "en": "Diamond Dire Wolf",
              "ch": "恐牙狼 钻石恐狼"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ヴェルズ・ウロボロス",
              "en": "Evilswarm Ouroboros",
              "ch": "入魔邪龙 乌洛波洛斯"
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
              "jp": "E・HERO アブソルートZero",
              "en": "Elemental HERO Absolute Zero",
              "ch": "元素英雄 绝对零度侠"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.50 ブラック・コーン号",
              "en": "Number 50: Blackship of Corn",
              "ch": "No.50 黑玉米号"
            },
            "count": 1
          }
        ],
        "side": [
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
              "jp": "超融合",
              "en": "Super Polymerization",
              "ch": "超融合"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "R－ライトジャスティス",
              "en": "R-Righteous Justice",
              "ch": "R-ライトジャスティス"
            },
            "count": 3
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
              "jp": "転生の予言",
              "en": "The Transmigration Prophecy",
              "ch": "转生的预言"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "昇天の黒角笛",
              "en": "Black Horn of Heaven",
              "ch": "升天黑角笛"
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
          }
        ]
      }
    },
    {
      "slug": "machine-gadget-neppatei-mini3-1st",
      "tier": "Tier 2",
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
        "tournamentName": "第3回熱波亭mini-LIMITED-",
        "date": "2025/11/15",
        "pilot": "スティーラー",
        "sourceUrl": "https://ygo1103.genexlab.yorunotsuzuki.com/1209/recipes/neppa-8921e3df721a",
        "mainCount": 40,
        "extraCount": 15,
        "sideCount": 15
      },
      "name": {
        "jp": "ガジェット（代償マシンガジェ型）",
        "en": "Gadget (Ultimate Offering Machine Gadget)",
        "ch": "齿轮（血之代偿机械型）",
        "kr": "가젯 (피의 대가 머신형)",
        "es": "Gadget (Machine Gadget con Ofrenda)"
      },
      "tagline": {
        "jp": "ブリキンギョ＋ギアギガントXで後続を切らさない、熱波亭mini優勝のガジェット",
        "en": "Tin Goldfish + Gear Gigant X keep the engine running: Neppatei mini's winning Gadget list",
        "ch": "锡金鱼+齿轮巨人X让展开不断：热波亭mini冠军的齿轮",
        "kr": "양철 금붕어+기어 기간트 X로 후속이 끊기지 않는 열파정 mini 우승 가젯",
        "es": "Tin Goldfish + Gear Gigant X sin parar: Gadget campeón del Neppatei mini"
      },
      "overview": {
        "jp": "第3回熱波亭mini-LIMITED-（2025/11/15）で優勝したスティーラー選手のガジェット。《ブリキンギョ》3枚と《二重召喚》3枚でランク4エクシーズを素早く成立させ、《ギアギガント X》で機械族をサーチして手札を増やします。《群雄割拠》3枚・《ソウルドレイン》3枚・《マクロコスモス》2枚をサイドに用意し、環境上位に合わせて立ち回れます。",
        "en": "Piloted by Stealer to 1st Place at the 3rd Neppatei mini -LIMITED- (2025/11/15). 3 Tin Goldfish and 3 Double Summon make Rank 4 Xyz easy, and Gear Gigant X searches extra Machines to refill the hand. The Side holds 3 Gozen... 3 Ancient Rules-style tech: 3 Crowd Control (Gunsou Kakkyo), 3 Soul Drain and 2 Macro Cosmos to adapt to the top decks.",
        "ch": "スティーラー选手夺得第3届热波亭mini-LIMITED-（2025/11/15）冠军的齿轮。3张锡金鱼与3张二重召唤快速成立阶级4超量，齿轮巨人X检索机械族补充手牌；副卡有群雄割据×3、灵魂吸取×3与宇宙旋风×2。",
        "kr": "스틸러 선수가 제3회 열파정 mini-LIMITED-(2025/11/15)에서 우승한 가젯. 양철 금붕어·쌍둥이 소환 각 3장으로 랭크4를 빠르게 완성하고 기어 기간트 X로 기계족을 서치. 사이드에 군웅할거·소울 드레인·매크로 코스모스.",
        "es": "Lista de Stealer, campeón del 3.º Neppatei mini -LIMITED- (2025/11/15). Tin Goldfish y Invocación Gemela ×3 facilitan los Xyz de Rango 4 y Gear Gigant X busca Máquinas; el Side lleva Gunsou Kakkyo ×3, Soul Drain ×3 y Macro Cosmos ×2."
      },
      "strengths": {
        "jp": [
          "ギアギガント Xで機械族を手札に加え、途切れない手札と戦線を維持できる",
          "《群雄割拠》などの対策札を難なく投入でき、対ヴェルズに強い",
          "ランク4エクシーズの量産スピードが非常に速い"
        ],
        "en": [
          "Gear Gigant X searches Machines and keeps the hand and board flowing",
          "Tech like Crowd Control slots in easily, strong against Evilswarm",
          "Mass-produces Rank 4 Xyz extremely fast"
        ],
        "ch": [
          "齿轮巨人X检索机械族，手牌与战线不断",
          "群雄割据等针对牌易于投入，对赫尔斯强势",
          "阶级4超量量产速度极快"
        ],
        "kr": [
          "기어 기간트 X로 기계족을 서치, 패와 전선이 끊기지 않음",
          "군웅할거 등 대책 카드를 쉽게 넣어 벨즈에 강함",
          "랭크4 엑시즈 양산 속도가 매우 빠름"
        ],
        "es": [
          "Gear Gigant X busca Máquinas y mantiene mano y campo",
          "Tecnologías como Gunsou Kakkyo entran fácil: fuerte vs Evilswarm",
          "Produce Rangos 4 a gran velocidad"
        ]
      },
      "weaknesses": {
        "jp": [
          "《増殖するＧ》など手札誘発に対して展開が止まりやすい",
          "ガジェットの被りによる事故のリスクがある"
        ],
        "en": [
          "Hand traps such as Maxx \"C\" can halt its development",
          "Duplicate Gadgets carry some brick risk"
        ],
        "ch": [
          "遇到增殖的G等手札诱发容易被打断",
          "齿轮撞牌有一定卡手风险"
        ],
        "kr": [
          "증식하는 G 등 핸드 트랩에 전개가 멈추기 쉬움",
          "가젯 겹침 사고 위험이 있음"
        ],
        "es": [
          "Maxx \"C\" y otras cartas de mano pueden frenar el despliegue",
          "Hay riesgo de brick por Gadgets repetidos"
        ]
      },
      "keyCombos": [
        {
          "title": {
            "jp": "ガジェット＋ブリキンギョ → ギアギガントX",
            "en": "Gadget + Tin Goldfish → Gear Gigant X",
            "ch": "齿轮＋锡金鱼 → 齿轮巨人X",
            "kr": "가젯＋양철 금붕어 → 기어 기간트 X",
            "es": "Gadget + Tin Goldfish → Gear Gigant X"
          },
          "steps": {
            "jp": "ガジェットを召喚してサーチを繋ぎ、手札から《ブリキンギョ》を特殊召喚してレベル4を2体並べます。《ギアギガント X》をエクシーズ召喚し、効果で2枚目のブリキンギョや後続の機械族をサーチして手札を増やします。",
            "en": "Summon a Gadget to chain searches, then Special Summon Tin Goldfish from the hand to line up two Level 4s. Xyz into Gear Gigant X and use its effect to fetch a second Goldfish or other Machines and rebuild the hand.",
            "ch": "召唤齿轮连锁检索，从手牌特殊召唤锡金鱼并排两只4星，超量召唤齿轮巨人X，以效果检索第2张锡金鱼或其他机械族扩充手牌。",
            "kr": "가젯을 소환해 서치를 이어가고 양철 금붕어를 특수 소환해 레벨4 2체를 깔고 기어 기간트 X를 엑시즈 소환, 효과로 2장째 금붕어나 기계족을 서치합니다.",
            "es": "Invoca un Gadget para encadenar búsquedas, Invoca de Modo Especial a Tin Goldfish para tener dos Nivel 4, haz Xyz de Gear Gigant X y busca otro Goldfish o Máquinas."
          }
        }
      ],
      "matchups": [
        {
          "opponent": {
            "jp": "ヴェルズ",
            "en": "Evilswarm",
            "ch": "赫尔斯",
            "kr": "벨즈",
            "es": "Evilswarm"
          },
          "rating": "Favored",
          "note": {
            "jp": "群雄割拠でオピオンの動きを抑え込める。",
            "en": "Crowd Control locks down Ophion's plays.",
            "ch": "群雄割据可压制欧菲昂的动作。",
            "kr": "군웅할거로 오피온의 움직임을 억제.",
            "es": "Gunsou Kakkyo frena las jugadas de Ophion."
          }
        },
        {
          "opponent": {
            "jp": "ゼンマイ",
            "en": "Wind-Up",
            "ch": "发条",
            "kr": "태엽",
            "es": "Wind-Up"
          },
          "rating": "Favored",
          "note": {
            "jp": "御前試合などの対策札を採用しやすい。",
            "en": "Tech like Gozen Match is easy to run against it.",
            "ch": "易于投入御前比试等针对牌。",
            "kr": "어전 시합 등 대책 카드를 넣기 쉬움.",
            "es": "Es fácil meter hate como Gozen Match."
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
            "count": 1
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
              "jp": "ブリキンギョ",
              "en": "Tin Goldfish",
              "ch": "ブリキンギョ"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "エフェクト・ヴェーラー",
              "en": "Effect Veiler",
              "ch": "效果遮蒙者"
            },
            "count": 2
          }
        ],
        "spells": [
          {
            "name": {
              "jp": "二重召喚",
              "en": "Double Summon",
              "ch": "二重召喚"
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
              "jp": "貪欲な壺",
              "en": "Pot of Avarice",
              "ch": "贪欲之壶"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "大嵐",
              "en": "Heavy Storm",
              "ch": "大岚"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "サイクロン",
              "en": "Mystical Space Typhoon",
              "ch": "旋风"
            },
            "count": 3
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
              "jp": "血の代償",
              "en": "Ultimate Offering",
              "ch": "血之代偿"
            },
            "count": 1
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
              "jp": "神の警告",
              "en": "Solemn Warning",
              "ch": "神之警告"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "激流葬",
              "en": "Torrential Tribute",
              "ch": "激流葬"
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
              "jp": "デモンズ・チェーン",
              "en": "Fiendish Chain",
              "ch": "恶魔之链"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "スターライト・ロード",
              "en": "Starlight Road",
              "ch": "スターライト・ロード"
            },
            "count": 1
          }
        ],
        "extra": [
          {
            "name": {
              "jp": "ギアギガント X",
              "en": "Gear Gigant X",
              "ch": "ギアギガント X"
            },
            "count": 2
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
              "jp": "交響魔人マエストローク",
              "en": "Maestroke the Symphony Djinn",
              "ch": "交响魔人 剑击指挥"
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
              "jp": "CNo.39 希望皇ホープレイ",
              "en": "Number C39: Utopia Ray",
              "ch": "CNo.39 希望皇 霍普雷"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ダイガスタ・エメラル",
              "en": "Daigusto Emeral",
              "ch": "大熏风骑士 翠玉"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.50 ブラック・コーン号",
              "en": "Number 50: Blackship of Corn",
              "ch": "No.50 黑玉米号"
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
              "jp": "No.106 巨岩掌ジャイアント・ハンド",
              "en": "Number 106: Giant Hand",
              "ch": "No.106 巨岩掌 巨手"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "恐牙狼 ダイヤウルフ",
              "en": "Diamond Dire Wolf",
              "ch": "恐牙狼 钻石恐狼"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ガガガガンマン",
              "en": "Gagaga Cowboy",
              "ch": "我我我枪手"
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
              "jp": "ヴェルズ・ウロボロス",
              "en": "Evilswarm Ouroboros",
              "ch": "入魔邪龙 乌洛波洛斯"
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
          }
        ],
        "side": [
          {
            "name": {
              "jp": "増殖するG",
              "en": "Maxx \"C\"",
              "ch": "増殖するG"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "A・ジェネクス・ドゥルダーク",
              "en": "Genex Ally Duradark",
              "ch": "A・ジェネクス・ドゥルダーク"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "聖なるバリア －ミラーフォース－",
              "en": "Mirror Force",
              "ch": "神圣防护罩 -反射镜力-"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "砂塵の大竜巻",
              "en": "Dust Tornado",
              "ch": "沙尘之大龙卷"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "群雄割拠",
              "en": "Rivalry of Warlords",
              "ch": "群雄割据"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "ソウルドレイン",
              "en": "Soul Drain",
              "ch": "灵魂抽取"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "マクロコスモス",
              "en": "Macro Cosmos",
              "ch": "マクロコスモス"
            },
            "count": 2
          }
        ]
      }
    },
    {
      "slug": "spellbook-neppatei-11th-top4",
      "tier": "Tier 2",
      "difficulty": 4,
      "accentColor": "from-violet-600 to-indigo-700",
      "tournamentResult": {
        "placement": "ベスト4",
        "placementLocalized": {
          "jp": "🥉 ベスト4",
          "en": "🥉 Top 4",
          "ch": "🥉 四强",
          "kr": "🥉 4강",
          "es": "🥉 Top 4"
        },
        "tournamentName": "第11回熱波亭-LIMITED-",
        "date": "2026/02/21",
        "pilot": "シンヤ",
        "sourceUrl": "https://ygo1103.genexlab.yorunotsuzuki.com/1209/recipes/neppa-fe0a4a4c63e2",
        "mainCount": 40,
        "extraCount": 15,
        "sideCount": 15
      },
      "name": {
        "jp": "魔導（魔導書7種型）",
        "en": "Spellbook (7 Spellbook types)",
        "ch": "魔导（魔导书7种型）",
        "kr": "마도 (마도서 7종형)",
        "es": "Spellbook (7 tipos de Libros)"
      },
      "tagline": {
        "jp": "ラメイソンとジュノンで毎ターン手札を補充し続ける、熱波亭第11回ベスト4の魔導",
        "en": "Refills the hand every turn with Lameison and Junon: Neppatei 11th Top 4 Spellbook",
        "ch": "借拉梅松与朱诺每回合补充手牌：热波亭第11届四强的魔导",
        "kr": "라메이송과 주논으로 매 턴 패를 보충. 열파정 제11회 4강 마도",
        "es": "Rellena la mano cada turno con Lameison y Junon: Spellbook Top 4 del 11.º Neppatei"
      },
      "overview": {
        "jp": "第11回熱波亭-LIMITED-（2026/02/21）でベスト4に入ったシンヤ選手の魔導。《グリモの魔導書》《ヒュグロの魔導書》《セフェルの魔導書》各3枚を中心に魔導書を7種採用し、《魔導法士 ジュノン》のノーコスト除去と《魔導書院ラメイソン》の手札補充でアドバンテージを稼ぎます。《エフェクト・ヴェーラー》3枚とサイドの《増殖するＧ》3枚で手札誘発にも備えています。",
        "en": "Piloted by Shinya to Top 4 at the 11th Neppatei -LIMITED- (2026/02/21). Seven Spellbook types, centered on 3 each of Grimo, Hygro and Sefer, feed Junon's no-cost removal and Lameison's hand refill. 3 Effect Veiler and 3 Maxx \"C\" in the Side prepare for hand traps.",
        "ch": "シンヤ选手在第11届热波亭-LIMITED-（2026/02/21）取得四强的魔导。以格里莫、休古罗、塞法各3张为核心共投入7种魔导书，借朱诺的无代价除去与拉梅松补牌累积优势；效果遮蔽者×3与副卡增殖的G×3应对手牌诱发。",
        "kr": "열파정 제11회 -LIMITED-(2026/02/21) 4강 신야 선수의 마도. 그리모·휴그로·세퍼 각 3장 중심의 마도서 7종으로 주논의 무코스트 제거와 라메이송의 패 보충으로 어드밴티지를 쌓습니다.",
        "es": "Lista de Shinya, Top 4 del 11.º Neppatei -LIMITED- (2026/02/21). Siete Libros con Grimo, Hygro y Sefer ×3 alimentan la remoción sin coste de Junon y la mano de Lameison; Veiler ×3 y Maxx \"C\" ×3 en el Side."
      },
      "strengths": {
        "jp": [
          "《魔導法士 ジュノン》のノーコスト除去で堅実にアドバンテージを稼げる",
          "《グリモの魔導書》や《魔導書院ラメイソン》で手札を毎ターン補充できる",
          "多彩な魔導書を状況に応じて使い分けるテクニカルな戦術が可能"
        ],
        "en": [
          "Junon's no-cost removal steadily builds advantage",
          "Grimo and Lameison refill the hand every turn",
          "Flexible Spellbook toolbox rewards technical play"
        ],
        "ch": [
          "朱诺的无代价除去稳步积累优势",
          "格里莫与拉梅松每回合补充手牌",
          "多样魔导书可视情况灵活运用"
        ],
        "kr": [
          "주논의 무코스트 제거로 착실히 어드밴티지 확보",
          "그리모·라메이송으로 매 턴 패 보충",
          "다양한 마도서를 상황에 맞게 운용"
        ],
        "es": [
          "La remoción sin coste de Junon genera ventaja",
          "Grimo y Lameison rellenan la mano cada turno",
          "Gran variedad de Libros para jugar con técnica"
        ]
      },
      "weaknesses": {
        "jp": [
          "《ヴェルズ・オピオン》に高レベルの主力を封じられやすい",
          "手札誘発や《増殖するＧ》が重い場面がある"
        ],
        "en": [
          "Evilswarm Ophion shuts down its high-level threats",
          "Hand traps and Maxx \"C\" can be painful"
        ],
        "ch": [
          "高星主力容易被赫尔斯·欧菲昂封锁",
          "手牌诱发与增殖的G较难应对"
        ],
        "kr": [
          "고레벨 주력이 벨즈 오피온에 봉쇄되기 쉬움",
          "핸드 트랩과 증식하는 G가 부담"
        ],
        "es": [
          "Ophion bloquea a sus amenazas de nivel alto",
          "Las cartas de mano y Maxx \"C\" duelen"
        ]
      },
      "keyCombos": [
        {
          "title": {
            "jp": "グリモ → ジュノン → 除去ループ",
            "en": "Grimo → Junon → Removal Loop",
            "ch": "格里莫 → 朱诺 → 除去循环",
            "kr": "그리모 → 주논 → 제거 루프",
            "es": "Grimo → Junon → Ciclo de remoción"
          },
          "steps": {
            "jp": "《グリモの魔導書》で魔導書をサーチ・墓地へ送り、《魔導法士 ジュノン》の効果で手札・墓地の魔導書を除外して相手のカードを破壊。《魔導書院ラメイソン》で手札を補充しながら、毎ターンアドバンテージを稼ぎます。",
            "en": "Use Grimo Spellbook to fetch or send Spellbooks, then Junon banishes Spellbooks from hand or graveyard to destroy the opponent's cards. Lameison keeps the hand stocked turn after turn.",
            "ch": "用格里莫魔导书检索/送墓魔导书，再由朱诺除外手牌/墓地的魔导书破坏对手卡片，同时借拉梅松持续补牌，逐回合累积优势。",
            "kr": "그리모로 마도서를 서치·묘지로 보내고, 주논 효과로 패·묘지의 마도서를 제외해 상대 카드를 파괴. 라메이송으로 패를 보충하며 어드밴티지를 쌓습니다.",
            "es": "Grimo busca o envía Libros, Junon destierra Libros de la mano o Cementerio para destruir cartas rivales, y Lameison repone la mano."
          }
        }
      ],
      "matchups": [
        {
          "opponent": {
            "jp": "ヴェルズ",
            "en": "Evilswarm",
            "ch": "赫尔斯",
            "kr": "벨즈",
            "es": "Evilswarm"
          },
          "rating": "Unfavored",
          "note": {
            "jp": "オピオンが高レベルの魔導を封じるため苦しい。",
            "en": "Ophion shuts off high-level Spellbook monsters, making this tough.",
            "ch": "欧菲昂封锁高星魔导，较为吃力。",
            "kr": "오피온이 고레벨 마도를 봉쇄해 불리.",
            "es": "Ophion apaga a los Spellbook de nivel alto; cruce difícil."
          }
        },
        {
          "opponent": {
            "jp": "水精鱗",
            "en": "Mermail",
            "ch": "水精鳞",
            "kr": "머메일",
            "es": "Mermail"
          },
          "rating": "Even",
          "note": {
            "jp": "展開速度勝負。除去で海皇や水精鱗を処理。",
            "en": "A speed race; remove Atlanteans and Mermails with Junon.",
            "ch": "展开速度之争，用除去处理海皇与水精鳞。",
            "kr": "전개 속도 싸움. 제거로 해황·머메일 처리.",
            "es": "Carrera de velocidad: elimina Atlanteans y Mermails con Junon."
          }
        }
      ],
      "deckList": {
        "monsters": [
          {
            "name": {
              "jp": "魔導法士 ジュノン",
              "en": "High Priestess of Prophecy",
              "ch": "魔導法士 ジュノン"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "魔導教士 システィ",
              "en": "Justice of Prophecy",
              "ch": "魔導教士 システィ"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "魔導書士 バテル",
              "en": "Spellbook Magician of Prophecy",
              "ch": "魔導書士 バテル"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "昇霊術師 ジョウゲン",
              "en": "Ascending Spiritualist Jogen",
              "ch": "昇霊術師 ジョウゲン"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "魔導戦士 ブレイカー",
              "en": "Breaker the Magical Warrior",
              "ch": "魔导战士 破坏者"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "エフェクト・ヴェーラー",
              "en": "Effect Veiler",
              "ch": "效果遮蒙者"
            },
            "count": 3
          }
        ],
        "spells": [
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
              "jp": "グリモの魔導書",
              "en": "Spellbook of Secrets",
              "ch": "グリモの魔導書"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "ヒュグロの魔導書",
              "en": "Spellbook of Power",
              "ch": "ヒュグロの魔導書"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "セフェルの魔導書",
              "en": "Sefer Spellbook",
              "ch": "セフェルの魔導書"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "アルマの魔導書",
              "en": "Spellbook of Eternity",
              "ch": "アルマの魔導書"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "トーラの魔導書",
              "en": "Spellbook of Wisdom",
              "ch": "トーラの魔導書"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "ゲーテの魔導書",
              "en": "Spellbook of Fate",
              "ch": "ゲーテの魔導書"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "ネクロの魔導書",
              "en": "Spellbook of Life",
              "ch": "ネクロの魔導書"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "魔導書院ラメイソン",
              "en": "The Grand Spellbook Tower",
              "ch": "魔導書院ラメイソン"
            },
            "count": 1
          }
        ],
        "traps": [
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
              "jp": "激流葬",
              "en": "Torrential Tribute",
              "ch": "激流葬"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "神の警告",
              "en": "Solemn Warning",
              "ch": "神之警告"
            },
            "count": 2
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
              "jp": "クリムゾン・ブレーダー",
              "en": "Crimson Blader",
              "ch": "クリムゾン・ブレーダー"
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
              "jp": "アーカナイト・マジシャン",
              "en": "Arcanite Magician",
              "ch": "アーカナイト・マジシャン"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "TG ハイパー・ライブラリアン",
              "en": "T.G. Hyper Librarian",
              "ch": "科技属 超图书馆员"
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
              "jp": "No.11 ビッグ・アイ",
              "en": "Number 11: Big Eye",
              "ch": "No.11 巨眼"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.50 ブラック・コーン号",
              "en": "Number 50: Blackship of Corn",
              "ch": "No.50 黑玉米号"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "交響魔人マエストローク",
              "en": "Maestroke the Symphony Djinn",
              "ch": "交响魔人 剑击指挥"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ガガガガンマン",
              "en": "Gagaga Cowboy",
              "ch": "我我我枪手"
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
              "jp": "発条機雷ゼンマイン",
              "en": "Wind-Up Zenmaines",
              "ch": "发条机雷 发条雷"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "シャインエルフ",
              "en": "Shining Elf",
              "ch": "闪光精灵"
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
              "jp": "ガチガチガンテツ",
              "en": "Gachi Gachi Gantetsu",
              "ch": "硬邦邦岩铁"
            },
            "count": 1
          }
        ],
        "side": [
          {
            "name": {
              "jp": "霊滅術師 カイクウ",
              "en": "Kycoo the Ghost Destroyer",
              "ch": "灵灭术师 海空"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "増殖するG",
              "en": "Maxx \"C\"",
              "ch": "増殖するG"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "大嵐",
              "en": "Heavy Storm",
              "ch": "大岚"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "サイクロン",
              "en": "Mystical Space Typhoon",
              "ch": "旋风"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "魔導書院ラメイソン",
              "en": "The Grand Spellbook Tower",
              "ch": "魔導書院ラメイソン"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "聖なるバリア －ミラーフォース－",
              "en": "Mirror Force",
              "ch": "神圣防护罩 -反射镜力-"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "群雄割拠",
              "en": "Rivalry of Warlords",
              "ch": "群雄割据"
            },
            "count": 3
          }
        ]
      }
    },
    {
      "slug": "inzektor-neppatei-mini5-1st",
      "tier": "Tier 2",
      "difficulty": 5,
      "accentColor": "from-emerald-600 to-teal-700",
      "tournamentResult": {
        "placement": "優勝",
        "placementLocalized": {
          "jp": "🏆 優勝",
          "en": "🏆 1st Place",
          "ch": "🏆 冠军",
          "kr": "🏆 우승",
          "es": "🏆 1.er Lugar"
        },
        "tournamentName": "第5回熱波亭mini-LIMITED-",
        "date": "2026/03/14",
        "pilot": "きたじま",
        "sourceUrl": "https://ygo1103.genexlab.yorunotsuzuki.com/1209/recipes/neppa-e43c6f75a288",
        "mainCount": 41,
        "extraCount": 15,
        "sideCount": 15
      },
      "name": {
        "jp": "甲虫装機（孵化・クリッター型）",
        "en": "Inzektor (Hatching & Sangan engine)",
        "ch": "甲虫装机（孵化·克里特型）",
        "kr": "인젝터 (부화·크리터형)",
        "es": "Inzektor (Hatching y Sangan)"
      },
      "tagline": {
        "jp": "ダンセル＆ホーネットの盤面破壊を目指す、孵化3枚の熱波亭mini優勝甲虫装機",
        "en": "3 Hatching aim for the Dragonfly + Hornet board wipe: Neppatei mini's winning Inzektor",
        "ch": "以孵化3张追求蜻蜓与大黄蜂拆场：热波亭mini冠军的甲虫装机",
        "kr": "부화 3장으로 단셀·호넷의 필드 파괴를 노리는 열파정 mini 우승 인젝터",
        "es": "Hatching ×3 buscan el barrido de Dragonfly + Hornet: Inzektor campeón del Neppatei mini"
      },
      "overview": {
        "jp": "第5回熱波亭mini-LIMITED-（2026/03/14）で優勝したきたじま選手の甲虫装機。《甲虫装機 ダンセル》《ホーネット》が制限のため、《孵化》3枚・《クリッター》・《終末の騎士》2枚・《魔界発現世行きデスガイド》2枚で初動へのアクセスを高めています。ダンセルとホーネットに触れた際の盤面掌握力は環境随一です。サイドには《増殖するＧ》《ソウルドレイン》各3枚を用意しています。",
        "en": "Piloted by Kitajima to 1st Place at the 5th Neppatei mini -LIMITED- (2026/03/14). With Dragonfly and Hornet limited, it boosts access with 3 Hatching, Sangan-style Critter, 2 Chaos Archer-style Fallen... 2 Zombie... 2 Doomcaliber... Actually: 2 Doomcaliber Knight and 2 Mezuki... 2 Deathguide-style enablers. Landing both Dragonfly and Hornet gives the strongest board control in the format. 3 Maxx \"C\" and 3 Soul Drain sit in the Side.",
        "ch": "きたじま选手夺得第5届热波亭mini-LIMITED-（2026/03/14）冠军的甲虫装机。由于蜻蜓与大黄蜂为限制卡，以孵化×3、克里特、终末骑士×2、魔界发现世行引导者×2提高启动率；一旦摸到二者，场面掌控为环境第一。副卡有增殖的G与灵魂吸取各3张。",
        "kr": "키타지마 선수가 제5회 열파정 mini-LIMITED-(2026/03/14)에서 우승한 인젝터. 단셀·호넷이 제한이라 부화 3장·크리터·종말의 기사 2장·데스 가이드 2장으로 초동 접근률을 높였습니다. 사이드에 증식하는 G·소울 드레인 각 3장.",
        "es": "Lista de Kitajima, campeón del 5.º Neppatei mini -LIMITED- (2026/03/14). Con Dragonfly y Hornet limitados, usa Hatching ×3, Critter, Caballero del Fin ×2 y Deathguide ×2 para acceder al motor; Maxx \"C\" y Soul Drain ×3 en el Side."
      },
      "strengths": {
        "jp": [
          "ダンセルとホーネットに触れた時の盤面掌握力は環境随一",
          "《グルフ》のレベル変動で各ランクのエクシーズを採用できる",
          "《リビングデッドの呼び声》3枚など蘇生札が厚い"
        ],
        "en": [
          "Unmatched board control once Dragonfly and Hornet connect",
          "Gulf's level change opens every Xyz rank",
          "3 Call of the Haunted and more revival support"
        ],
        "ch": [
          "摸到蜻蜓与大黄蜂后场面掌控居环境之首",
          "格尔夫的等级变动可使用各阶级超量",
          "3张死者苏生等复活手段充足"
        ],
        "kr": [
          "단셀·호넷을 잡으면 필드 장악력이 환경 최고",
          "굴프의 레벨 변동으로 모든 랭크의 엑시즈 채용",
          "리빙데드의 호출 3장 등 부활 수단 풍부"
        ],
        "es": [
          "Control de campo inigualable al conectar Dragonfly y Hornet",
          "El cambio de nivel de Gulf abre todos los Rangos",
          "Llamada de los Condenados ×3 y más reanimación"
        ]
      },
      "weaknesses": {
        "jp": [
          "《D.D.クロウ》に効果へチェーンされると制限カードを除外される",
          "《増殖するＧ》など手札誘発の影響を受けやすい"
        ],
        "en": [
          "D.D. Crow in response can banish a limited Inzektor",
          "Susceptible to hand traps such as Maxx \"C\""
        ],
        "ch": [
          "被D.D.乌鸦连锁会除外限制卡",
          "容易受到增殖的G等手牌诱发影响"
        ],
        "kr": [
          "D.D. 크로우가 효과에 체인하면 제한 카드를 제외당함",
          "증식하는 G 등 핸드 트랩에 취약"
        ],
        "es": [
          "D.D. Crow puede desterrar un Inzektor limitado",
          "Vulnerable a Maxx \"C\" y otras cartas de mano"
        ]
      },
      "keyCombos": [
        {
          "title": {
            "jp": "グルフ装備 → ダンセル＆ホーネット",
            "en": "Gulf Equip → Dragonfly & Hornet",
            "ch": "格尔夫装备 → 蜻蜓与大黄蜂",
            "kr": "굴프 장착 → 단셀 & 호넷",
            "es": "Equipar Gulf → Dragonfly y Hornet"
          },
          "steps": {
            "jp": "《甲虫装機 グルフ》に甲虫装機を装備して墓地へ送り、デッキから《ダンセル》《ホーネット》を特殊召喚。装備と破壊を繰り返して相手の盤面を壊し、ランク別のエクシーズでフィニッシュします。",
            "en": "Equip an Inzektor to Gulf, then send it to the graveyard to summon Dragonfly and Hornet from the deck. Repeat equipping and destroying to dismantle the opponent's board and finish with the right-rank Xyz.",
            "ch": "让格尔夫装备甲虫装机后送入墓地，从卡组特殊召唤蜻蜓与大黄蜂，反复装备与破坏瓦解对手场面，再以合适阶级的超量收尾。",
            "kr": "굴프에 인젝터를 장착해 묘지로 보내고 덱에서 단셀·호넷을 특수 소환. 장착과 파괴를 반복해 필드를 무너뜨리고 랭크별 엑시즈로 마무리.",
            "es": "Equipa un Inzektor a Gulf, mándalo al Cementerio para traer a Dragonfly y Hornet; repite para destruir el campo y cierra con el Xyz adecuado."
          }
        }
      ],
      "matchups": [
        {
          "opponent": {
            "jp": "水精鱗",
            "en": "Mermail",
            "ch": "水精鳞",
            "kr": "머메일",
            "es": "Mermail"
          },
          "rating": "Even",
          "note": {
            "jp": "透破抜きでマーメイルのメインギミックごと対策できる。",
            "en": "Tech like Penetrate-Out can counter Mermail's whole main engine.",
            "ch": "透破抜可连同主要组件一起针对。",
            "kr": "투파발 등으로 머메일 메인 기믹을 대응 가능.",
            "es": "Tecnologías específicas contrarrestan su motor principal."
          }
        },
        {
          "opponent": {
            "jp": "ヴェルズ",
            "en": "Evilswarm",
            "ch": "赫尔斯",
            "kr": "벨즈",
            "es": "Evilswarm"
          },
          "rating": "Even",
          "note": {
            "jp": "展開力は高いが、D.D.クロウなどの妨害に注意。",
            "en": "High output, but watch out for D.D. Crow-style interruptions.",
            "ch": "展开力强，需注意D.D.乌鸦等干扰。",
            "kr": "전개력은 높지만 D.D. 크로우 등 방해 주의.",
            "es": "Gran despliegue, pero cuidado con D.D. Crow."
          }
        }
      ],
      "deckList": {
        "monsters": [
          {
            "name": {
              "jp": "甲虫装機 ホーネット",
              "en": "Inzektor Hornet",
              "ch": "甲虫装機 ホーネット"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "甲虫装機 ダンセル",
              "en": "Inzektor Dragonfly",
              "ch": "甲虫装機 ダンセル"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "甲虫装機 センチピード",
              "en": "Inzektor Centipede",
              "ch": "甲虫装機 センチピード"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "甲虫装機 グルフ",
              "en": "Inzektor Gulf",
              "ch": "甲虫装機 グルフ"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "甲虫装機 ホッパー",
              "en": "Inzektor Hopper",
              "ch": "甲虫装機 ホッパー"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "甲虫装機 ギガマンティス",
              "en": "Inzektor Giga-Mantis",
              "ch": "甲虫装機 ギガマンティス"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "甲虫装機 ギガウィービル",
              "en": "Inzektor Giga-Weevil",
              "ch": "甲虫装機 ギガウィービル"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ダーク・アームド・ドラゴン",
              "en": "Dark Armed Dragon",
              "ch": "暗黑武装龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "クリッター",
              "en": "Sangan",
              "ch": "三眼怪"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "魔界発現世行きデスガイド",
              "en": "Tour Guide From the Underworld",
              "ch": "由魔界到现世的死亡导游"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "終末の騎士",
              "en": "Armageddon Knight",
              "ch": "终末之骑士"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "BF－精鋭のゼピュロス",
              "en": "Blackwing - Zephyros the Elite",
              "ch": "黑羽-精锐之泽费洛斯"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "エフェクト・ヴェーラー",
              "en": "Effect Veiler",
              "ch": "效果遮蒙者"
            },
            "count": 2
          }
        ],
        "spells": [
          {
            "name": {
              "jp": "孵化",
              "en": "Hatching",
              "ch": "孵化"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "サイクロン",
              "en": "Mystical Space Typhoon",
              "ch": "旋风"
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
              "jp": "おろかな埋葬",
              "en": "Foolish Burial",
              "ch": "愚蠢的埋葬"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "甲虫装機の魔剣 ゼクトキャリバー",
              "en": "Inzektor Sword - Zektkaliber",
              "ch": "甲虫装機の魔剣 ゼクトキャリバー"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "闇の誘惑",
              "en": "Allure of Darkness",
              "ch": "暗之诱惑"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "大嵐",
              "en": "Heavy Storm",
              "ch": "大岚"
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
              "jp": "リビングデッドの呼び声",
              "en": "Call of the Haunted",
              "ch": "活死人的呼声"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "リミット・リバース",
              "en": "Limit Reverse",
              "ch": "リミット・リバース"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "強制終了",
              "en": "Forced Termination",
              "ch": "強制終了"
            },
            "count": 2
          }
        ],
        "extra": [
          {
            "name": {
              "jp": "甲虫装機 エクサビートル",
              "en": "Inzektor Exa-Beetle",
              "ch": "甲虫装機 エクサビートル"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.61 ヴォルカザウルス",
              "en": "Number 61: Volcasaurus",
              "ch": "No.61 火山恐龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "迅雷の騎士ガイアドラグーン",
              "en": "Gaia Dragon, the Thunder Charger",
              "ch": "迅雷之骑士 盖亚龙骑士"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "恐牙狼 ダイヤウルフ",
              "en": "Diamond Dire Wolf",
              "ch": "恐牙狼 钻石恐狼"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "セイクリッド・トレミスM7",
              "en": "Constellar Ptolemy M7",
              "ch": "星圣神龙 托勒密星团M7"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ラヴァルバル・チェイン",
              "en": "Lavalval Chain",
              "ch": "熔岩谷锁链龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ダイガスタ・エメラル",
              "en": "Daigusto Emeral",
              "ch": "大熏风骑士 翠玉"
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
              "jp": "始祖の守護者ティラス",
              "en": "Tiras, Keeper of Genesis",
              "ch": "始祖の守護者ティラス"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "発条機雷ゼンマイン",
              "en": "Wind-Up Zenmaines",
              "ch": "发条机雷 发条雷"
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
              "jp": "ヴェルズ・ナイトメア",
              "en": "Evilswarm Nightmare",
              "ch": "入魔梦魇"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "交響魔人マエストローク",
              "en": "Maestroke the Symphony Djinn",
              "ch": "交响魔人 剑击指挥"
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
              "jp": "増殖するG",
              "en": "Maxx \"C\"",
              "ch": "増殖するG"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "キラー・トマト",
              "en": "Killer Tomato",
              "ch": "キラー・トマト"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "速攻のかかし",
              "en": "Swift Scarecrow",
              "ch": "速攻のかかし"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "エフェクト・ヴェーラー",
              "en": "Effect Veiler",
              "ch": "效果遮蒙者"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ソウルドレイン",
              "en": "Soul Drain",
              "ch": "灵魂抽取"
            },
            "count": 3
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
              "jp": "妖精の風",
              "en": "Fairy Wind",
              "ch": "妖精の風"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "神の警告",
              "en": "Solemn Warning",
              "ch": "神之警告"
            },
            "count": 2
          }
        ]
      }
    },
    {
      "slug": "dark-world-neppatei-15th-1st",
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
        "tournamentName": "第15回熱波亭-LIMITED-",
        "date": "2026/09/20",
        "pilot": "白目の人",
        "sourceUrl": "https://ygo1103.genexlab.yorunotsuzuki.com/1209/recipes/neppa-35bb7af497ab",
        "mainCount": 40,
        "extraCount": 15,
        "sideCount": 15
      },
      "name": {
        "jp": "暗黒界（トランス・デーモン型）",
        "en": "Dark World (Trance Demon build)",
        "ch": "暗黑界（变换恶魔型）",
        "kr": "암흑계 (트랜스 데몬형)",
        "es": "Dark World (versión Trance Demon)"
      },
      "tagline": {
        "jp": "トランス・デーモンで手札と墓地を循環。熱波亭第15回を制した暗黒界",
        "en": "Trance Demon cycles hand and graveyard: Dark World won the 15th Neppatei",
        "ch": "借变换恶魔循环手牌与墓地：热波亭第15届冠军的暗黑界",
        "kr": "트랜스 데몬으로 패와 묘지를 순환. 열파정 제15회 우승 암흑계",
        "es": "Trance Demon recicla mano y Cementerio: Dark World campeón del 15.º Neppatei"
      },
      "overview": {
        "jp": "第15回熱波亭-LIMITED-（2026/09/20）で優勝した白目の人選手の暗黒界。1209で新たに使える《トランス・デーモン》を3枚採用し、《暗黒界の龍神 グラファ》《術師 スノウ》《狩人 ブラウ》を安定して動かします。《魔界発現世行きデスガイド》2枚で展開を補強しつつ、《ライトロード・ハンター ライコウ》3枚と《群雄割拠》2枚、《スキルドレイン》をサイドに積み、ヴェルズやマーメイルなど多彩な対面に備えます。",
        "en": "Piloted by Shirome-no-hito to 1st Place at the 15th Neppatei -LIMITED- (2026/09/20). Three Trance Demon, newly available in 1209, keep Grapha, Snoww and Broww running smoothly, while 2 Deathguide-style enablers add speed. The Side packs 3 Lightsworn Hunter Raikou, 2 Crowd Control and 2 Skill Drain to cover Evilswarm, Mermail and more.",
        "ch": "白目の人选手夺得第15届热波亭-LIMITED-（2026/09/20）冠军的暗黑界。投入1209新可用的变换恶魔×3稳定运转格拉法、斯诺与布劳，并以魔界发现世行引导者×2补强展开；副卡有雷光猎手×3、群雄割据×2与技能抽取，应对赫尔斯、水精鳞等多种对局。",
        "kr": "시로메노히토 선수가 제15회 열파정 -LIMITED-(2026/09/20)에서 우승한 암흑계. 1209에서 쓸 수 있는 트랜스 데몬 3장으로 그라파·스노우·브라우를 안정적으로 운용. 사이드에 라이코우 3장·군웅할거 2장·스킬 드레인.",
        "es": "Lista de Shirome-no-hito, campeón del 15.º Neppatei -LIMITED- (2026/09/20). Trance Demon ×3, disponible en 1209, mueve a Grapha, Snoww y Broww con fluidez; el Side lleva Raikou ×3, Gunsou Kakkyo ×2 y Skill Drain."
      },
      "strengths": {
        "jp": [
          "《トランス・デーモン》が暗黒界の効果起動と肉壁の両方をこなす",
          "メイン戦ではグラファの破壊効果が通るため、ヴェルズ・オピオン1体なら突破しやすい",
          "《魔のデッキ破壊ウイルス》でマーメイルに対して一気に勝利に近づける"
        ],
        "en": [
          "Trance Demon both triggers Dark World effects and serves as a wall",
          "Grapha's destroy effect works in Game 1, making a lone Ophion easy to beat",
          "Dark Deck... the virus package swings the Mermail matchup"
        ],
        "ch": [
          "变换恶魔既能发动暗黑界效果又能当肉盾",
          "主卡战中格拉法破坏效果有效，单只欧菲昂易破解",
          "魔之卡组破坏病毒可对水精鳞迅速取得优势"
        ],
        "kr": [
          "트랜스 데몬이 암흑계 효과 기동과 방패를 겸함",
          "1경기에서는 그라파 파괴 효과가 통해 오피온 1체는 돌파 쉬움",
          "마의 덱 파괴 바이러스로 머메일 상대 승기 확보"
        ],
        "es": [
          "Trance Demon activa efectos y sirve de muro",
          "En el Game 1, Grapha destruye y supera a un Ophion",
          "El virus acerca la victoria contra Mermail"
        ]
      },
      "weaknesses": {
        "jp": [
          "サイド後は《次元の裂け目》《マクロコスモス》を入れられる懸念がある",
          "捨てるカードと捨てられるカードが揃わないと安定しない"
        ],
        "en": [
          "After siding, Dimensional Fissure and Macro Cosmos are a worry",
          "Needs the right discard/discarded pieces to stay consistent"
        ],
        "ch": [
          "换边后需担心次元裂缝与宇宙旋风",
          "需要弃牌与被弃牌的组合才稳定"
        ],
        "kr": [
          "사이드 후 차원의 틈·매크로 코스모스가 우려",
          "버리는 카드와 버려지는 카드가 맞아야 안정"
        ],
        "es": [
          "Tras el Side temen Fisura Dimensional y Macro Cosmos",
          "Necesita combinar piezas para ser consistente"
        ]
      },
      "keyCombos": [
        {
          "title": {
            "jp": "トランス・デーモン → グラファ展開",
            "en": "Trance Demon → Grapha Line",
            "ch": "变换恶魔 → 格拉法展开",
            "kr": "트랜스 데몬 → 그라파 전개",
            "es": "Trance Demon → Línea Grapha"
          },
          "steps": {
            "jp": "《暗黒界の取引》や《墓穴の道連れ》で暗黒界を捨て、《トランス・デーモン》で効果を起動。《暗黒界の門》で除外されたモンスターを回収し、《グラファ》で相手のカードを破壊しながら手札を維持します。",
            "en": "Discard Dark World monsters with Dealings or Dragged Down into the Grave, trigger them with Trance Demon, recover banished monsters with Gateway to Dark World, and use Grapha to destroy cards while keeping hand size.",
            "ch": "用取引或墓穴的同伴弃暗黑界怪兽，借变换恶魔发动效果，以暗黑界之门回收被除外怪兽，再由格拉法破坏对手卡片并维持手牌。",
            "kr": "거래·길동무로 암흑계를 버리고 트랜스 데몬으로 효과 기동, 문으로 제외된 몬스터를 회수, 그라파로 상대 카드를 파괴하며 패를 유지.",
            "es": "Descarta con Tratos o Arrastrar a la Tumba, activa con Trance Demon, recupera con Puerta y destruye con Grapha manteniendo la mano."
          }
        }
      ],
      "matchups": [
        {
          "opponent": {
            "jp": "水精鱗",
            "en": "Mermail",
            "ch": "水精鳞",
            "kr": "머메일",
            "es": "Mermail"
          },
          "rating": "Favored",
          "note": {
            "jp": "魔のデッキ破壊ウイルスで一気に勝利に近づける。",
            "en": "The virus package can swing the matchup quickly.",
            "ch": "病毒组合可迅速取得优势。",
            "kr": "바이러스로 단숨에 승기를 잡을 수 있음.",
            "es": "El virus puede decidir el duelo rápidamente."
          }
        },
        {
          "opponent": {
            "jp": "ヴェルズ",
            "en": "Evilswarm",
            "ch": "赫尔斯",
            "kr": "벨즈",
            "es": "Evilswarm"
          },
          "rating": "Even",
          "note": {
            "jp": "オピオンでグラファのSSは封じられるが、メインの破壊効果は通る。",
            "en": "Ophion blocks Grapha's Special Summon but its destroy effect still works in Game 1.",
            "ch": "欧菲昂封锁格拉法特召，但主卡战中破坏效果仍有效。",
            "kr": "오피온이 그라파 특수 소환을 막지만 파괴 효과는 통함.",
            "es": "Ophion bloquea su Invocación Especial, pero la destrucción funciona."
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
              "jp": "魔界発現世行きデスガイド",
              "en": "Tour Guide From the Underworld",
              "ch": "由魔界到现世的死亡导游"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "トランス・デーモン",
              "en": "Trance Demon",
              "ch": "トランス・デーモン"
            },
            "count": 3
          }
        ],
        "spells": [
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
              "jp": "暗黒界の取引",
              "en": "Dark World Dealings",
              "ch": "暗黒界の取引"
            },
            "count": 2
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
              "jp": "大嵐",
              "en": "Heavy Storm",
              "ch": "大岚"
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
              "jp": "おろかな埋葬",
              "en": "Foolish Burial",
              "ch": "愚蠢的埋葬"
            },
            "count": 1
          },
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
              "jp": "闇の誘惑",
              "en": "Allure of Darkness",
              "ch": "暗之诱惑"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "暗黒界に続く結界通路",
              "en": "Barrier Tunnel to Dark World",
              "ch": "暗黒界に続く結界通路"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "テラ・フォーミング",
              "en": "Terraforming",
              "ch": "星球改造"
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
              "jp": "サイクロン",
              "en": "Mystical Space Typhoon",
              "ch": "旋风"
            },
            "count": 2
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
              "jp": "激流葬",
              "en": "Torrential Tribute",
              "ch": "激流葬"
            },
            "count": 2
          }
        ],
        "extra": [
          {
            "name": {
              "jp": "虚空海竜リヴァイエール",
              "en": "Leviair the Sea Dragon",
              "ch": "虚空海龙 利维艾尔"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "発条機雷ゼンマイン",
              "en": "Wind-Up Zenmaines",
              "ch": "发条机雷 发条雷"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "太鼓魔人テンテンテンポ",
              "en": "Drum Demon Ten-Ten-Tempo",
              "ch": "太鼓魔人テンテンテンポ"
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
              "jp": "No.30 破滅のアシッド・ゴーレム",
              "en": "Number 30: Acid Golem of Destruction",
              "ch": "No.30 破滅のアシッド・ゴーレム"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ガガガガンマン",
              "en": "Gagaga Cowboy",
              "ch": "我我我枪手"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ラヴァルバル・チェイン",
              "en": "Lavalval Chain",
              "ch": "熔岩谷锁链龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "交響魔人マエストローク",
              "en": "Maestroke the Symphony Djinn",
              "ch": "交响魔人 剑击指挥"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ヴェルズ・ナイトメア",
              "en": "Evilswarm Nightmare",
              "ch": "入魔梦魇"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.106 巨岩掌ジャイアント・ハンド",
              "en": "Number 106: Giant Hand",
              "ch": "No.106 巨岩掌 巨手"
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
              "jp": "No.22 不乱健",
              "en": "Number 22: Zombiestein",
              "ch": "No.22 不乱健"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "聖刻神龍－エネアード",
              "en": "Hieratic Sacred Dragon - Ennead",
              "ch": "聖刻神龍-エネアード"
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
          }
        ],
        "side": [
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
              "jp": "カオス・ソルジャー －開闢の使者－",
              "en": "Black Luster Soldier - Envoy of the Beginning",
              "ch": "カオス・ソルジャー -開闢の使者-"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "Sin スターダスト・ドラゴン",
              "en": "Malefic Stardust Dragon",
              "ch": "Sin スターダスト・ドラゴン"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "サイクロン",
              "en": "Mystical Space Typhoon",
              "ch": "旋风"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ツイスター",
              "en": "Twister",
              "ch": "龙卷"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "魔のデッキ破壊ウイルス",
              "en": "Deck Devastation Virus",
              "ch": "魔之卡组破坏病毒"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "闇のデッキ破壊ウイルス",
              "en": "Dark Deck-Destruction Virus",
              "ch": "闇のデッキ破壊ウイルス"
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
              "jp": "御前試合",
              "en": "Gozen Match",
              "ch": "御前試合"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "スキルドレイン",
              "en": "Skill Drain",
              "ch": "技能抽取"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "異次元への隙間",
              "en": "Gap to the Different Dimension",
              "ch": "異次元への隙間"
            },
            "count": 1
          }
        ]
      }
    },
    {
      slug: "wind-up-ycs-toronto-1st",
      tier: "Tier 1",
      region: "tcg",
      difficulty: 3,
      accentColor: "from-teal-600 to-cyan-700",
      tournamentResult: {
        placement: "優勝",
        placementLocalized: PLACEMENT_1ST,
        tournamentName: "2012 YCS Toronto (TCG)",
        date: "2012/09/01",
        pilot: "Joshua Graham",
        sourceUrl: "https://shootingstardragon.wordpress.com/2012/09/04/ycs-toronto-decklists/",
        mainCount: 40,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "風アップ（YCSトロント優勝・TCG）",
        en: "Wind-Up (YCS Toronto 1st · TCG)",
        ch: "风召唤（YCS多伦多冠军·TCG）",
        kr: "윈드업 (YCS 토론토 우승·TCG)",
        es: "Wind-Up (1.º YCS Toronto · TCG)",
      },
      tagline: {
        jp: "風アップ・ファクトリーのドローで盤面を作り、キャリアー・ゼンマイティ3体重ねのゼンマイオウで殴り切る王道ビート",
        en: "Wind-Up Factory fuel feeds Carrier Zenmaity into a triple-overlay Arsenal Zenmaioh beatdown",
        ch: "风召唤工厂抽牌铺场，3张载体风马叠出武装风马王超融合压制",
        kr: "윈드업 팩토리 드로우로 판을 만들고 캐리어 젠마이티 3장 중첩의 젠마이오우로 밀어붙이는 비트다운",
        es: "Wind-Up Factory da robo; 3 Carrier Zenmaity apilados desembocan en Arsenal Zenmaioh",
      },
      overview: {
        jp: "YCSトロント2012優勝のJoshua Graham選手の風アップ構築。TCGで先行していた風アップテーマの完成形で、《風アップ・ファクトリー》3枚で手札を回し、サメ・ネズミ・ウサギの下級3種を展開。X素材に《風アップ・キャリアー・ゼンマイティ》を重ねて《風アップ・アーセナル・ゼンマイオウ》を出し、1ターン2度攻撃で押し切ります。サイドに《スノーマンイーター》を厚く積み、ミラー戦のXyz同士の殴り合いに備えています。",
        en: "Joshua Graham's champion Wind-Up list. Triple Wind-Up Factory keeps the hand flowing while Shark, Rat and Rabbit fill the field. Carrier Zenmaity stacked as Xyz material becomes Wind-Up Arsenal Zenmaioh, a double-attacking boss that closes games. Snowman Eater is sided heavily for the mirror.",
        ch: "Joshua Graham的冠军风召唤构筑。3张风召唤工厂持续抽牌，鲨鱼、老鼠、兔子铺场，载体风马作为超量素材叠出武装风马王，一回合两次攻击终结对局。侧赛大量投入雪人食者应对镜像战。",
        kr: "Joshua Graham의 우승 윈드업 덱. 팩토리 3장으로 손패를 돌리고 샤크·랫·래빗을 전개, 캐리어 젠마이티를 엑시즈 소재로 쌓아 젠마이오우의 2회 공격으로 끝냅니다. 사이드에 스노우맨 이터를 두껍게 넣어 거울 매치에 대비합니다.",
        es: "La lista ganadora de Joshua Graham. Triple Wind-Up Factory mantiene la mano, y Shark/Rat/Rabbit arman el campo. Zenmaity como material Xyz se convierte en Arsenal Zenmaioh, jefe de doble ataque. Llevan Snowman Eater de side para el espejo.",
      },
      strengths: {
        jp: [
          "ファクトリー3枚で毎ターン2枚ドローが安定し、初動事故が少ない",
          "下級3種が互いをサーチし合い、どの手札からでも展開できる",
          "ゼンマイオウは一度立てば攻撃力が伸び続け、殴り切り性能が高い",
        ],
        en: [
          "Triple Factory guarantees 2 draws a turn with few dead hands",
          "The three Lv1 Wind-Ups search each other for consistent setup",
          "Zenmaioh keeps growing in ATK and finishes games once established",
        ],
        ch: [
          "3张工厂保证每回合抽2张，起手质量高",
          "三级风召唤互相检索，任何手牌都能展开",
          "风马王一旦登场攻击力持续增长，收尾能力强",
        ],
        kr: [
          "팩토리 3장으로 매턴 드로우 2장이 안정적",
          "레벨1 윈드업끼리 서로 서치해 어떤 핸드든 전개 가능",
          "젠마이오우는 한 번 서면 공격력이 계속 올라 종결력이 높음",
        ],
        es: [
          "Triple Factory asegura 2 robos por turno con pocas manos muertas",
          "Los tres Wind-Up de nivel 1 se buscan entre sí para montar el juego",
          "Zenmaioh crece en ATK una vez en campo y cierra partidas",
        ],
      },
      weaknesses: {
        jp: [
          "展開パターンが単調で、妨害カードを引かれると機能が止まる",
          "手札誘発型の防御が薄く、先攻の制圧デッキに押されやすい",
        ],
        en: [
          "Linear gameplan; disruption cards can shut the whole engine down",
          "Little hand-trap style defense, so it can get run over going first",
        ],
        ch: [
          "展开路线单一，被干扰卡命中时引擎停摆",
          "防守手段偏少，先攻容易被压制",
        ],
        kr: [
          "전개가 단조로워 방해 카드에 엔진이 멈춤",
          "수비 수단이 적어 선공 압박에 밀리기 쉬움",
        ],
        es: [
          "Juego lineal; las cartas de disrupción pueden parar todo el motor",
          "Poca defensa reactiva, puede sufrir yendo segundo",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "ファクトリー展開 → キャリアー3重ね → ゼンマイオウ",
            en: "Factory setup → triple Carrier Zenmaity → Arsenal Zenmaioh",
            ch: "工厂铺场 → 3载体风马叠加 → 武装风马王",
            kr: "팩토리 전개 → 캐리어 젠마이티 3장 중첩 → 젠마이오우",
            es: "Factory monta → 3 Zenmaity apilados → Arsenal Zenmaioh",
          },
          steps: {
            jp: "《風アップ・ファクトリー》で風アップモンスターを2枚ドローし、サメ・ネズミ・ウサギを特殊召喚。《風アップ・キャリアー・ゼンマイティ》をX素材に重ねて《風アップ・アーセナル・ゼンマイオウ》をX召喚。1ターンに2度攻撃でき、X素材を外して攻撃力を伸ばしながら殴り切ります。",
            en: "Factory draws two more Wind-Ups, summon Shark/Rat/Rabbit, overlay three Carrier Zenmaity as Xyz material for Arsenal Zenmaioh. It attacks twice per turn and detaches material to keep growing.",
            ch: "工厂抽2张风召唤，特殊召唤鲨鱼/老鼠/兔子，将3张载体风马作为超量素材召唤武装风马王，每回合攻击两次并可解放素材提升攻击力。",
            kr: "팩토리가 윈드업 2장을 뽑고 샤크·랫·래빗을 소환, 캐리어 젠마이티 3장을 엑시즈 소재로 쌓아 젠마이오우 소환. 매턴 2회 공격하며 소재 해제로 공격력을 올립니다.",
            es: "Factory roba dos Wind-Up más, invoca Shark/Rat/Rabbit y apila 3 Zenmaity como material para Arsenal Zenmaioh, que ataca dos veces por turno y despega material para crecer.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "カラクリ", en: "Karakuri", ch: "机械", kr: "카라쿠리", es: "Karakuri" },
          rating: "Even",
          note: {
            jp: "どちらもXyzビートダウン。ファクトリーのドロー力で初動はこちらが上だが、カラクリの耐久に注意。",
            en: "Xyz mirror-ish race; Factory's draw gives Wind-Up the faster start, but watch Karakuri's staying power.",
            ch: "同为超量打击；工厂抽牌让风召唤起步更快，但要提防机械的耐久。",
            kr: "엑시즈 비트다운 대결. 팩토리 드로우로 윈드업이 선행하지만 카라쿠리의 지구전에 주의.",
            es: "Carrera de beatdown Xyz; el robo de Factory da ventaja inicial a Wind-Up, pero cuidado con la resistencia de Karakuri.",
          },
        },
        {
          opponent: { jp: "ドラグニティ", en: "Dragunity", ch: "龙骑兵", kr: "드래그니티", es: "Dragunity" },
          rating: "Even",
          note: {
            jp: "次元幽閉・激流葬が竜騎士の展開を止めやすいが、レベル4縛りのない展開には注意。",
            en: "Dimensional Prison and Torrential Tribute can blunt Dragunity's plays, though their flexible levels still apply pressure.",
            ch: "次元幽闭与激流葬能压制龙骑兵，但其不受等级限制的展开仍有威胁。",
            kr: "차원유폐·격류장으로 드래그니티 전개를 막기 쉽지만 레벨 제한 없는 전개는 주의.",
            es: "Dimensional Prison y Torrential Tribute frenan a Dragunity, aunque su flexibilidad de niveles sigue presionando.",
          },
        },
        {
          opponent: { jp: "ギシキ", en: "Gishki", ch: "吉西基", kr: "기시키", es: "Gishki" },
          rating: "Favored",
          note: {
            jp: "速攻で押し切れる。ギシキの罠展開が整う前に攻撃を通せば有利。",
            en: "Fast enough to outrace Gishki before their trap wall assembles.",
            ch: "速度足以抢在吉西基后场成型前压制。",
            kr: "기시키 함정벽이 갖춰지기 전에 밀어붙이면 유리.",
            es: "Suficientemente rápido para ganar la carrera antes de que el muro de trampas de Gishki se complete.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("風アップ・サメ", "Wind-Up Shark", 3),
          c("風アップ・ネズミ", "Wind-Up Rat", 3),
          c("風アップ・ウサギ", "Wind-Up Rabbit", 3),
          c("マックス・\"C\"", "Maxx \"C\"", 2),
          c("スノーマンイーター", "Snowman Eater", 2, "雪人食者"),
          c("風アップ・マジシャン", "Wind-Up Magician", 2),
          c("サンダー・キング・レイオウ", "Thunder King Rai-Oh", 2, "雷王"),
          c("魔界発現世行きデスガイド", "Tour Guide from the Underworld", 2, "冥界的导游"),
          c("クリッター", "Sangan", 1, "三眼怪"),
        ],
        spells: [
          c("風アップ・ファクトリー", "Wind-Up Factory", 3),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("強欲で謙虚な壺", "Pot of Duality", 2, "强欲而谦虚之壶"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("貪欲な壺", "Pot of Avarice", 1, "贪欲之壶"),
          c("大嵐", "Heavy Storm", 1, "大岚"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
        ],
        traps: [
          c("聖なるバリア －ミラーフォース－", "Mirror Force", 2, "神圣防护罩 -反射镜力-"),
          c("激流葬", "Torrential Tribute", 2, "激流葬"),
          c("次元幽閉", "Dimensional Prison", 2, "次元幽闭"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
        ],
        extra: [
          c("風アップ・ゼンマイネス", "Wind-Up Zenmaines", 2),
          c("Adreus Keeper of Armageddon", "Adreus, Keeper of Armageddon", 1),
          c("メイストローク・ザ・シンフォニー・ジン", "Maestroke the Symphony Djinn", 1),
          c("No.20 ギガ・ブリリアント", "Number 20: Giga-Brilliant", 1),
          c("No.30 アシッド・ゴーレム", "Number 30: Acid Golem of Destruction", 1),
          c("風アップ・キャリアー・ゼンマイティ", "Wind-Up Carrier Zenmaity", 1),
          c("No.16 ショック・マスター", "Number 16: Shock Master", 1),
          c("ティラス・キーパー・オブ・ジェネシス", "Tiras, Keeper of Genesis", 1),
          c("風アップ・ゼンマイスター", "Wind-Up Zenmaister", 1),
          c("レヴィアイル・ザ・シー・ドラゴン", "Leviair the Sea Dragon", 1),
          c("Photon Papilloperative", "Photon Papilloperative", 1),
          c("テンポルポ・ザ・パーカッション・ジン", "Temtempo the Percussion Djinn", 1),
          c("No.17 リバイアサン・ドラゴン", "Number 17: Leviathan Dragon", 1),
          c("風アップ・アーセナル・ゼンマイオウ", "Wind-Up Arsenal Zenmaioh", 1),
        ],
        side: [
          c("Messenger of Peace", "Messenger of Peace", 3),
          c("デモンズ・チェーン", "Fiendish Chain", 2, "恶魔之链"),
          c("砂塵の大竜巻", "Dust Tornado", 2, "沙尘之大龙卷"),
          c("ソウル・テイカー", "Soul Taker", 2),
          c("次元の裂け目", "Dimensional Fissure", 2, "次元裂缝"),
          c("スノーマンイーター", "Snowman Eater", 1, "雪人食者"),
          c("Wind-Up Hunter", "Wind-Up Hunter", 1),
          c("サイクロン", "Mystical Space Typhoon", 1, "旋风"),
          c("マックス・\"C\"", "Maxx \"C\"", 1),
        ],
      },
    },
    {
      slug: "psychic-grandsoil-ycs-toronto-2nd",
      tier: "Tier 1",
      region: "tcg",
      difficulty: 4,
      accentColor: "from-purple-600 to-violet-700",
      tournamentResult: {
        placement: "準優勝",
        placementLocalized: PLACEMENT_2ND,
        tournamentName: "2012 YCS Toronto (TCG)",
        date: "2012/09/01",
        pilot: "Jeff Jones",
        sourceUrl: "https://shootingstardragon.wordpress.com/2012/09/04/ycs-toronto-decklists/",
        mainCount: 40,
        extraCount: 15,
        sideCount: 14,
      },
      name: {
        jp: "サイキック・グランドソイル（YCSトロント準優勝・TCG）",
        en: "Psychic Grandsoil (YCS Toronto 2nd · TCG)",
        ch: "异界王灵魂（YCS多伦多亚军·TCG）",
        kr: "사이킥 그랜드소일 (YCS 토론토 준우승·TCG)",
        es: "Psychic Grandsoil (2.º YCS Toronto · TCG)",
      },
      tagline: {
        jp: "サイキック・コマンダーとグランドソイルで1ターンキルを狙う、ドロー特化の爆発型サイキック",
        en: "Psychic Commander plus Grandsoil set up a one-turn kill — a draw-heavy explosive Psychic build",
        ch: "灵魂指挥官与异界王灵魂发动单回合击杀的爆发型灵魂构筑",
        kr: "사이킥 커맨더와 그랜드소일로 원턴킬을 노리는 드로우 특화 사이킥",
        es: "Psychic Commander + Grandsoil montan un one-turn kill en un build Psychic de robo puro",
      },
      overview: {
        jp: "YCSトロント準優勝のJeff Jones選手のサイキック・グランドソイル構築。《サイキック・コマンダー》3枚で《グランドソイル・ザ・エレメンタル・ロード》を手札から直接特殊召喚し、《エマージェンシー・テレポート》と《ミラクル・シンクロ・フュージョン》でXyzを展開する爆発力が売り。手札にキープされる《グレート・ラット》と《トラゴエディア》の捨て札コストを活かし、後攻からの捲り返しも狙えます。",
        en: "Jeff Jones' runner-up Psychic Grandsoil. Three Psychic Commander put Grandsoil the Elemental Lord straight from hand, then Emergency Teleport and Miracle Synchro Fusion build Xyz monsters fast. Giant Rat and Tragoedia give discard outlets so the deck still works going second.",
        ch: "Jeff Jones的亚军灵魂异界王构筑。3张灵魂指挥官直接从手牌特殊召唤异界王灵魂，再由紧急脱出与奇迹同步融合快速铺超量。巨鼠与悲剧提供弃牌出口，后攻也能翻盘。",
        kr: "Jeff Jones의 준우승 사이킥 그랜드소일. 사이킥 커맨더 3장으로 그랜드소일을 손에서 바로 소환하고 긴급탈출·미라클 싱크로 퓨전으로 엑시즈를 펼칩니다. 자이언트 랫·트라고에디아가 버리기 출구가 되어 후공에서도 역전 가능합니다.",
        es: "El Psychic Grandsoil subcampeón de Jeff Jones. Tres Psychic Commander invocan a Grandsoil directo desde la mano, y Emergency Teleport + Miracle Synchro Fusion montan Xyz rápido. Giant Rat y Tragoedia dan salidas de descarte para jugar de segundo.",
      },
      strengths: {
        jp: [
          "コマンダー3枚でボスを手札から即座に展開できる",
          "緊急テレポート3枚でアドバンテージを稼ぎながらXyzに繋ぐ",
          "捨て札コストを要求する構成で、後攻からの捲り返しが可能",
        ],
        en: [
          "Commander ×3 puts the boss on field from hand immediately",
          "Triple Emergency Teleport fuels Xyz plays while gaining advantage",
          "Discard costs mean it can still combo going second",
        ],
        ch: [
          "3张指挥官让Boss直接从手牌登场",
          "3张紧急脱出边赚资源边接超量",
          "弃牌费用设计让后攻也能展开",
        ],
        kr: [
          "커맨더 3장으로 보스를 손에서 즉시 전개",
          "긴급탈출 3장으로 어드밴티지를 챙기며 엑시즈 연결",
          "버리기 비용 덕에 후공에서도 콤보 가능",
        ],
        es: [
          "×3 Commander pone al jefe en campo desde la mano al instante",
          "Triple Emergency Teleport genera ventaja mientras monta Xyz",
          "Los costes de descarte permiten combo yendo segundo",
        ],
      },
      weaknesses: {
        jp: [
          "サイキック専用の縛りが強く、メタに対するサイドの幅が狭い",
          "罠が《サイキック・オーバーロード》1枚のみで、妨害への耐性が低い",
        ],
        en: [
          "Heavy Psychic archetype restriction limits sideboard flexibility",
          "Only one Psychic Overload in traps means weak disruption coverage",
        ],
        ch: [
          "灵魂专属限制较强，侧赛调整空间有限",
          "陷阱仅1张灵魂过载，干扰覆盖薄弱",
        ],
        kr: [
          "사이킥 전용 제약이 강해 사이드 폭이 좁음",
          "함정이 사이킥 오버로드 1장뿐이라 방해 내성이 낮음",
        ],
        es: [
          "La restricción Psychic limita mucho el sideboard",
          "Solo una Psychic Overload en trampas: poca cobertura de disrupción",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "コマンダーでグランドソイル → 緊急テレポートでXyz展開",
            en: "Commander drops Grandsoil → Teleport fuels Xyz",
            ch: "指挥官放异界王 → 紧急脱出接超量",
            kr: "커맨더로 그랜드소일 소환 → 텔레포트로 엑시즈 전개",
            es: "Commander baja a Grandsoil → Teleport alimenta Xyz",
          },
          steps: {
            jp: "《サイキック・コマンダー》を発動して《グランドソイル・ザ・エレメンタル・ロード》を特殊召喚。《エマージェンシー・テレポート》で手札のサイキックを墓地へ送りアドバンテージを稼ぎ、素材を重ねて《アルティメット・アクシオン・キッカー》や《No.17 リバイアサン・ドラゴン》へ繋ぎます。",
            en: "Psychic Commander special summons Grandsoil the Elemental Lord. Emergency Teleport dumps Psychic monsters for advantage, and stacked material goes into Ultimate Axon Kicker or Number 17 Leviathan Dragon.",
            ch: "灵魂指挥官特殊召唤异界王灵魂；紧急脱出将灵魂怪送入墓地赚取优势，叠素材接究极轴踢或No.17利维坦。",
            kr: "사이킥 커맨더로 그랜드소일 소환, 긴급탈출로 사이킥을 묘지로 보내 어드밴티지를 얻고 소재를 쌓아 얼티밋 액시온 키커·No.17로 연결합니다.",
            es: "Psychic Commander invoca a Grandsoil. Emergency Teleport manda Psychic al cementerio por ventaja y el material apilado va a Ultimate Axon Kicker o Number 17.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "六武衆", en: "Six Samurai", ch: "六武众", kr: "육무중", es: "Six Samurai" },
          rating: "Unfavored",
          note: {
            jp: "先攻でシエンを立てられると大ダメージが通りにくい。後攻捲りの精度が試される。",
            en: "A fast first-turn Shi En can run this over; the deck must win the going-second scramble.",
            ch: "对手先攻立紫炎时难以打出伤害，考验后攻翻盘精度。",
            kr: "선공 시엔에 큰 데미지를 넣기 어려움. 후공 역전 싸움의 완성도가 관건.",
            es: "Un Shi En rápido en primer turno puede pasar por encima; depende del juego de segundo.",
          },
        },
        {
          opponent: { jp: "HEROビート", en: "HERO Beat", ch: "英雄节拍", kr: "히어로 비트", es: "HERO Beat" },
          rating: "Even",
          note: {
            jp: "エフェクト・ヴェーラーとサイドのサイバー・ドラゴンでHERO展開を牽制できる。",
            en: "Effect Veiler plus sided Cyber Dragon can pressure HERO's setup lines.",
            ch: "效果遮蒙者加侧赛电子龙可牵制英雄展开。",
            kr: "이펙트 베일러와 사이드 사이버 드래곤으로 히어로 전개 견제 가능.",
            es: "Effect Veiler y el Cyber Dragon de side presionan las líneas de montaje de HERO.",
          },
        },
        {
          opponent: { jp: "ダークワールド", en: "Dark World", ch: "暗世界", kr: "다크월드", es: "Dark World" },
          rating: "Even",
          note: {
            jp: "どちらも速攻型。先攻の展開勝負と、トラゴエディアで相手の手札を削る駆け引きが鍵。",
            en: "Both are aggressive; winning the first-turn race and using Tragoedia to strip hands decides it.",
            ch: "双方均为速攻；先攻展开与悲剧削手牌的博弈是关键。",
            kr: "둘 다 공격형. 선공 전개 싸움과 트라고에디아 핸드 파괴 싸움이 관건.",
            es: "Ambos son agresivos; gana la carrera del primer turno y Tragoedia para desgastar manos.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("グランドソイル・ザ・エレメンタル・ロード", "Grandsoil the Elemental Lord", 3),
          c("セリーン・サイキック・ウィッチ", "Serene Psychic Witch", 3),
          c("サイレント・サイキック・ウィザード", "Silent Psychic Wizard", 2),
          c("ジャイアント・ラット", "Giant Rat", 2),
          c("トラゴエディア", "Tragoedia", 2),
          c("サイキック・コマンダー", "Psychic Commander", 2),
          c("サイキック・ジャンパー", "Psychic Jumper", 2),
          c("カード・トルーパー", "Card Trooper", 2),
          c("マックス・\"C\"", "Maxx \"C\"", 2),
          c("エフェクト・ヴェーラー", "Effect Veiler", 2, "效果遮蒙者"),
          c("ネオスペース・グランド・モル", "Neo-Spacian Grand Mole", 1),
          c("Esper Girl", "Esper Girl", 1),
          c("冥府の使者ゴーズ", "Gorz the Emissary of Darkness", 1, "冥府之使者 格斯"),
        ],
        spells: [
          c("緊急脱出", "Emergency Teleport", 3),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("ミラクル・シンクロ・フュージョン", "Miracle Synchro Fusion", 2),
          c("強欲で謙虚な壺", "Pot of Duality", 2, "强欲而谦虚之壶"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("貪欲な壺", "Pot of Avarice", 1, "贪欲之壶"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("クリーチャー・スワップ", "Creature Swap", 1),
          c("精神支配", "Mind Control", 1),
          c("大嵐", "Heavy Storm", 1, "大岚"),
        ],
        traps: [
          c("サイキック・オーバーロード", "Psychic Overload", 1),
        ],
        extra: [
          c("アルティメット・アクシオン・キッカー", "Ultimate Axon Kicker", 2),
          c("サイキック・ナイトメア", "Psychic Nightmare", 1),
          c("思考の支配者 アークファイアンド", "Thought Ruler Archfiend", 1),
          c("大地の騎士ガイアナイト", "Gaia Knight, the Force of Earth", 1, "大地之骑士 盖亚骑士"),
          c("ナチュル・ビースト", "Naturia Beast", 1, "大地神兽"),
          c("ナチュル・パルキオン", "Naturia Barkion", 1, "自然木鳞龙"),
          c("マジカル・アンドロイド", "Magical Android", 1, "魔法安卓"),
          c("サイキック・ライフトランサー", "Psychic Lifetrancer", 1),
          c("A・O・J カタストル", "Ally of Justice Catastor", 1, "正义盟军 灾亡兽"),
          c("ブラック・ローズ・ドラゴン", "Black Rose Dragon", 1, "黑蔷薇龙"),
          c("風アップ・ゼンマイネス", "Wind-Up Zenmaines", 1),
          c("No.17 リバイアサン・ドラゴン", "Number 17: Leviathan Dragon", 1),
          c("ソウル・オブ・シルバーマウンテン", "Soul of Silvermountain", 1),
        ],
        side: [
          c("サイバー・ドラゴン", "Cyber Dragon", 2, "电子龙"),
          c("異次元への隙間", "Crevice into the Different Dimension", 2),
          c("Royal Decree", "Royal Decree", 2),
          c("御前試合", "Gozen Match", 2),
          c("ニードル・セーリング", "Needle Ceiling", 2),
          c("マックス・\"C\"", "Maxx \"C\"", 1),
          c("サイクロン", "Mystical Space Typhoon", 1, "旋风"),
          c("サイファー・スカウター", "Kinetic Soldier", 1),
          c("キメラテック・フォートレス・ドラゴン", "Chimeratech Fortress Dragon", 1, "混沌战士 -开辟的使者-"),
        ],
      },
    },
    {
      slug: "machina-geargia-ycs-toronto-3rd",
      tier: "Tier 1",
      region: "tcg",
      difficulty: 3,
      accentColor: "from-slate-500 to-slate-700",
      tournamentResult: {
        placement: "ベスト4",
        placementLocalized: PLACEMENT_TOP4,
        tournamentName: "2012 YCS Toronto (TCG)",
        date: "2012/09/01",
        pilot: "Jordan Kornntoff",
        sourceUrl: "https://shootingstardragon.wordpress.com/2012/09/04/ycs-toronto-decklists/",
        mainCount: 40,
        extraCount: 14,
        sideCount: 15,
      },
      name: {
        jp: "マキナ・ギアギア（YCSトロント4位・TCG）",
        en: "Machina Geargia (YCS Toronto Top 4 · TCG)",
        ch: "机甲装甲（YCS多伦多四强·TCG）",
        kr: "마키나 기어기아 (YCS 토론토 4강·TCG)",
        es: "Machina Geargia (Top 4 YCS Toronto · TCG)",
      },
      tagline: {
        jp: "ギアギアーマーの壁で盤面を固め、ギア・ギガントXとNo.39 ユートピアでXyzを量産する耐久型マシン",
        en: "Geargiarmor walls the field while Gear Gigant X and Utopia mass-produce Xyz monsters — a durable Machine build",
        ch: "装甲机怪筑墙稳住场面，齿轮巨人X与No.39乌托邦量产超量的耐久机甲构筑",
        kr: "기어기아머 벽으로 판을 지키고 기어 기간트 X·No.39 유토피아로 엑시즈를 양산하는 지구전형 머신",
        es: "Geargiarmor blinda el campo y Gear Gigant X + Utopia fabrican Xyz — un Machine de resistencia",
      },
      overview: {
        jp: "YCSトロント4位のJordan Kornntoff選手のマキナ・ギアギア混合構築。《ギアギアーマー》と《ギアギアアクセラレーター》で《ギア・ギガントX》を展開し、《ギアギアーセナル》で墓地のギアギアを回収。《強制転移装置》2枚を軸にした罠15枚構成で相手の展開を止めつつ、エクストラは《スターダスト・ドラゴン》と《No.39 ユートピア》でXyzの質を担保します。",
        en: "Jordan Kornntoff's Top 4 Machina Geargia hybrid. Geargiarmor and Geargiaccelerator set up Gear Gigant X while Geargiarsenal recycles Geargia monsters from the GY. Fifteen traps headlined by Compulsory Evacuation Device lock the opponent down, and Stardust Dragon plus Number 39 Utopia keep the extra deck strong.",
        ch: "Jordan Kornntoff的四强机甲装甲混合构筑。装甲机怪与加速装甲铺出齿轮巨人X，军火装甲回收墓地装甲怪。15张陷阱以强制转移装置为核心压制对手，超量方面由星尘龙与No.39乌托邦保证质量。",
        kr: "Jordan Kornntoff의 4강 마키나 기어기아 혼합 빌드. 기어기아머·기어기아액셀러레이터로 기어 기간트 X를 펼치고 기어기아스널이 묘지 기어기아를 회수. 강제전이장치 2장을 축으로 한 함정 15장으로 상대 전개를 막고, 엑스트라는 스타더스트·No.39로 질을 확보합니다.",
        es: "El Top 4 de Jordan Kornntoff: Machina + Geargia. Geargiarmor y Geargiaccelerator montan Gear Gigant X y Geargiarsenal recicla desde el cementerio. 15 trampas con Compulsory Evacuation Device frenan al rival; Stardust Dragon y Number 39 sostienen el extra.",
      },
      strengths: {
        jp: [
          "罠15枚構成で相手の展開を強く牽制できる",
          "ギアギアの墓地回収で長期戦にも耐えられる",
          "ギガントXの素材になった後もユートピアに繋げる器用さ",
        ],
        en: [
          "15 traps give heavy disruption coverage",
          "Geargia GY recursion lets it grind long games",
          "Gigant X's spent material still feeds into Utopia lines",
        ],
        ch: [
          "15张陷阱提供强干扰",
          "装甲怪墓地回收支撑持久战",
          "齿轮巨人X用过的素材还能接乌托邦",
        ],
        kr: [
          "함정 15장으로 상대 전개를 강하게 견제",
          "기어기아 묘지 회수로 지구전에 강함",
          "기간트 X 소재를 유토피아로 이어가는 활용도",
        ],
        es: [
          "15 trampas dan gran cobertura de disrupción",
          "La recursión de Geargia permite partidas largas",
          "El material gastado de Gigant X sigue alimentando Utopia",
        ],
      },
      weaknesses: {
        jp: [
          "初動がやや遅く、速攻デッキに先を越されると苦しい",
          "《強制転移装置》を除去されると防御網に穴が開く",
        ],
        en: [
          "Slightly slow starter; aggressive decks can get ahead of it",
          "Removing Compulsory Evacuation Device opens big holes in the wall",
        ],
        ch: [
          "起步稍慢，面对速攻容易被抢先",
          "强制转移装置被除去后防线出现漏洞",
        ],
        kr: [
          "초동이 다소 느려 공격형에 선수를 뺏기면 불리",
          "강제전이장치 제거 시 방어망에 구멍",
        ],
        es: [
          "Inicio algo lento; los agresivos pueden adelantarse",
          "Si quitan Compulsory Evacuation Device el muro se resiente",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "ギアギア展開 → ギガントX → ユートピア牽制",
            en: "Geargia setup → Gigant X → Utopia pressure",
            ch: "装甲怪展开 → 齿轮巨人X → 乌托邦压制",
            kr: "기어기아 전개 → 기간트 X → 유토피아 압박",
            es: "Geargia monta → Gigant X → presión de Utopia",
          },
          steps: {
            jp: "《ギアギアーマー》を特殊召喚して《ギアギアアクセラレーター》を展開、《ギア・ギガントX》をX召喚。相手の攻撃を受け止めつつ《強制転移装置》でターンを凌ぎ、余剰素材は《No.39 ユートピア》や《ギアギアーセナル》で回収して次のXyzへ繋げます。",
            en: "Special summon Geargiarmor, extend with Geargiaccelerator into Gear Gigant X. Stall with Compulsory Evacuation Device while recycling spare material through Geargiarsenal into Number 39 Utopia.",
            ch: "特殊召唤装甲机怪，用加速装甲接齿轮巨人X；以强制转移装置拖延回合，经军火装甲回收余量接No.39乌托邦。",
            kr: "기어기아머 소환 후 기어기아액셀러레이터로 기어 기간트 X 소환. 강제전이장치로 턴을 버티고 여유 소재는 기어기아스널·No.39로 회수해 다음 엑시즈로 연결.",
            es: "Invoca Geargiarmor, extiende con Geargiaccelerator a Gear Gigant X. Aguanta con Compulsory Evacuation Device y recicla material sobrante vía Geargiarsenal hacia Number 39.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "ファイアー・フォーメーション", en: "Fire Fist", ch: "火拳", kr: "파이어 피스트", es: "Fire Fist" },
          rating: "Even",
          note: {
            jp: "罠の多さで相打ちを狙えるが、先攻の火力には注意。ギガントXの耐久が鍵。",
            en: "Trap density can trade favorably, but watch their first-turn burst — Gigant X's bulk matters.",
            ch: "陷阱数量可打成互消，但要提防对方先攻火力，巨人X的耐久是关键。",
            kr: "함정 다수로 맞교환 가능하지만 선공 화력 주의. 기간트 X의 내구력이 관건.",
            es: "La cantidad de trampas permite intercambios favorables, pero ojo al burst rival; importa la mole de Gigant X.",
          },
        },
        {
          opponent: { jp: "風アップ", en: "Wind-Up", ch: "风召唤", kr: "윈드업", es: "Wind-Up" },
          rating: "Unfavored",
          note: {
            jp: "ファクトリーのドロー力に押され、速攻に対して展開速度が足りない。",
            en: "Outdrawn by Factory and likely too slow against their aggression.",
            ch: "抽牌速度不敌工厂，面对其速攻展开偏慢。",
            kr: "팩토리 드로우에 밀리고 전개 속도가 부족.",
            es: "Superado en robo por Factory y probablemente demasiado lento contra su agresión.",
          },
        },
        {
          opponent: { jp: "水族エクシーズ", en: "Water Xyz", ch: "水族超量", kr: "수족 엑시즈", es: "Water Xyz" },
          rating: "Favored",
          note: {
            jp: "レベル制限のある相手には強制転移装置とユートピアの制圧が効きやすい。",
            en: "Compulsory Evacuation Device and Utopia pressure hit level-locked Xyz decks hard.",
            ch: "强制转移装置与乌托邦对受等级限制的超量构筑很有效。",
            kr: "레벨 제한 있는 상대에게 강제전이장치·유토피아 압박이 효과적.",
            es: "Compulsory Evacuation Device y la presión de Utopia castigan a los Xyz con límite de nivel.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("マキナ・ギアフレーム", "Machina Gearframe", 3),
          c("ギアギアーマー", "Geargiarmor", 3),
          c("ギアギアアクセラレーター", "Geargiaccelerator", 3),
          c("ギアギアーセナル", "Geargiarsenal", 2),
          c("マキナ・フォートレス", "Machina Fortress", 2),
          c("マキナ・キャノン", "Machina Cannon", 1),
          c("マキナ・ピースキーパー", "Machina Peacekeeper", 1),
        ],
        spells: [
          c("強欲で謙虚な壺", "Pot of Duality", 2, "强欲而谦虚之壶"),
          c("月の書", "Book of Moon", 1, "月之书"),
          c("禁じられた聖槍", "Forbidden Lance", 1, "禁忌的圣枪"),
          c("ソウル・テイカー", "Soul Taker", 1),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("大嵐", "Heavy Storm", 1, "大岚"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("貪欲な壺", "Pot of Avarice", 1, "贪欲之壶"),
          c("サイクロン", "Mystical Space Typhoon", 1, "旋风"),
        ],
        traps: [
          c("強制転移装置", "Compulsory Evacuation Device", 2),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("激流葬", "Torrential Tribute", 2, "激流葬"),
          c("奈落の落とし穴", "Bottomless Trap Hole", 2, "奈落的落穴"),
          c("聖なるバリア －ミラーフォース－", "Mirror Force", 2, "神圣防护罩 -反射镜力-"),
          c("Starlight Road", "Starlight Road", 2),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
          c("デモンズ・チェーン", "Fiendish Chain", 1, "恶魔之链"),
          c("次元幽閉", "Dimensional Prison", 1, "次元幽闭"),
        ],
        extra: [
          c("ギア・ギガントX", "Gear Gigant X", 2),
          c("スターダスト・ドラゴン", "Stardust Dragon", 2, "星尘龙"),
          c("No.39 ユートピア", "Number 39: Utopia", 2),
          c("ジェムナイト・パール", "Gem-Knight Pearl", 1),
          c("メイストローク・ザ・シンフォニー・ジン", "Maestroke the Symphony Djinn", 1),
          c("ヴァイロン・ディシグマ", "Vylon Disigma", 1),
          c("Photon Papilloperative", "Photon Papilloperative", 1),
          c("No.C39 ユートピア・レイ", "Number C39: Utopia Ray", 1),
          c("No.11 ビッグ・アイ", "Number 11: Big Eye", 1),
          c("スチールスウォーム・ローチ", "Steelswarm Roach", 1),
          c("No.16 ショック・マスター", "Number 16: Shock Master", 1),
        ],
        side: [
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("化石竜 ディノパキケファロ", "Fossil Dyna Pachycephalo", 2),
          c("群雄割拠", "Rivalry of Warlords", 2, "群雄割据"),
          c("次元の裂け目", "Dimensional Fissure", 2, "次元裂缝"),
          c("影を封じる魔法陣", "Shadow-Imprisoning Mirror", 2),
          c("禁じられた聖杯", "Forbidden Chalice", 1),
          c("禁じられた聖槍", "Forbidden Lance", 1, "禁忌的圣枪"),
          c("大地砕き", "Smashing Ground", 1),
          c("マックス・\"C\"", "Maxx \"C\"", 1),
          c("光を封じる魔法陣", "Light-Imprisoning Mirror", 1),
        ],
      },
    },
    {
      slug: "wind-up-ycs-toronto-4th",
      tier: "Tier 2",
      region: "tcg",
      difficulty: 3,
      accentColor: "from-teal-500 to-emerald-600",
      tournamentResult: {
        placement: "ベスト4",
        placementLocalized: PLACEMENT_TOP4,
        tournamentName: "2012 YCS Toronto (TCG)",
        date: "2012/09/01",
        pilot: "Peter Tran",
        sourceUrl: "https://shootingstardragon.wordpress.com/2012/09/04/ycs-toronto-decklists/",
        mainCount: 41,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "風アップ（YCSトロント4位・TCG）",
        en: "Wind-Up (YCS Toronto Top 4 · TCG)",
        ch: "风召唤（YCS多伦多四强·TCG）",
        kr: "윈드업 (YCS 토론토 4강·TCG)",
        es: "Wind-Up (Top 4 YCS Toronto · TCG)",
      },
      tagline: {
        jp: "優勝リストと同じ風アップ骨格にサイコロ・ヴェーラーとメタ対応のサイドを組んだ別解構築",
        en: "Same Wind-Up core as the champion, with Effect Veiler and a heavily sided answer suite",
        ch: "与冠军同核心的风召唤，加入效果遮蒙者与针对性侧赛的另一解构筑",
        kr: "우승 덱과 같은 윈드업 코어에 이펙트 베일러와 메타 대응 사이드를 넣은 다른 해답",
        es: "Mismo núcleo Wind-Up que el campeón, con Effect Veiler y un side muy pensado para el meta",
      },
      overview: {
        jp: "YCSトロント4位のPeter Tran選手の風アップ構築。優勝リストと同じ《風アップ・ファクトリー》軸だが、メインに《エフェクト・ヴェーラー》を1枚採用し、サイドは《スノーマンイーター》と《砂塵の大竜巻》で相手のXyz・展開を削る構成。マッチアップごとにサイドを厚く組み替えるメタ読みの強さが特徴です。",
        en: "Peter Tran's Top 4 Wind-Up. Same Factory core as the champion but with Effect Veiler maindecked and a sideboard built to strip opposing Xyz plays with Snowman Eater and Dust Tornado. Heavy sideboarding is the edge here.",
        ch: "Peter Tran的四强风召唤。与冠军相同的工厂核心，但主卡带1张效果遮蒙者，侧赛用雪人食者与沙尘大龙卷削减对手超量展开。针对性换边是其优势。",
        kr: "Peter Tran의 4강 윈드업. 우승 덱과 같은 팩토리 코어에 이펙트 베일러 1장을 넣고, 사이드는 스노우맨 이터·대형 모래바람으로 상대 엑시즈 전개를 깎는 구성. 매치업별 사이드 교체가 강점입니다.",
        es: "El Top 4 de Peter Tran. Mismo núcleo Factory que el campeón pero con Effect Veiler en main y un side lleno de Snowman Eater y Dust Tornado para castigar Xyz rivales. El sideboarding fino es su baza.",
      },
      strengths: {
        jp: [
          "優勝リストと同等の初動展開力を持つ",
          "サイド15枚で各種アーキタイプへの回答が揃っている",
          "エクストラにユートピア・レイヴァイルを増量し、Xyzの選択肢が広い",
        ],
        en: [
          "Same explosive setup as the champion list",
          "15 side cards give answers to nearly every archetype",
          "Extra deck adds Utopia and double Leviair for flexible Xyz lines",
        ],
        ch: [
          "与冠军表同级的起步展开力",
          "15张侧赛覆盖各流派答案",
          "超量加重乌托邦与利维艾尔，Xyz选择更宽",
        ],
        kr: [
          "우승 덱급 초동 전개력",
          "사이드 15장으로 각 아키타입 대응 완비",
          "엑스트라에 유토피아·레비아르 증량으로 엑시즈 선택지 확대",
        ],
        es: [
          "Mismo montaje explosivo que la lista campeona",
          "15 cartas de side cubren casi todos los arquetipos",
          "Extra reforzado con Utopia y doble Leviair para líneas Xyz flexibles",
        ],
      },
      weaknesses: {
        jp: [
          "ヴェーラー1枚では手札誘発が心もとない",
          "サイド依存度が高く、序盤の引き次第で出し方が変わる",
        ],
        en: [
          "Only one Veiler leaves thin hand disruption",
          "Heavy reliance on sideboarding; early draws shape the plan",
        ],
        ch: [
          "仅1张遮蒙者手牌干扰偏弱",
          "依赖换边，起手决定打法",
        ],
        kr: [
          "베일러 1장으로는 핸드 디스럽션이 부족",
          "사이드 의존도가 높아 초반 드로우가 운용을 좌우",
        ],
        es: [
          "Solo un Veiler deja poca disrupción de mano",
          "Mucho depende del side; la mano inicial define el plan",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "ファクトリー → 下級展開 → キャリアー経由でゼンマイオウ",
            en: "Factory → Lv1 swarm → Carrier into Zenmaioh",
            ch: "工厂 → 三级铺场 → 载体接风马王",
            kr: "팩토리 → 레벨1 전개 → 캐리어로 젠마이오우",
            es: "Factory → enjambre Lv1 → Zenmaioh vía Carrier",
          },
          steps: {
            jp: "《風アップ・ファクトリー》で手札を増やし、サメ・ネズミ・ウサギを展開。《風アップ・キャリアー・ゼンマイティ》を重ねて《風アップ・アーセナル・ゼンマイオウ》をX召喚し、1ターン2度攻撃で押し切ります。後攻は《エフェクト・ヴェーラー》で相手の展開を止めます。",
            en: "Factory refills the hand, summon the three Lv1 Wind-Ups, overlay Carrier Zenmaity into Arsenal Zenmaioh for double attacks. Going second, Effect Veiler can freeze the opponent's turn.",
            ch: "工厂补充手牌，展开鲨鱼/老鼠/兔子，叠载体风马召唤武装风马王双攻收尾。后攻用效果遮蒙者冻结对手回合。",
            kr: "팩토리로 손패를 채우고 레벨1 윈드업을 전개, 캐리어 젠마이티를 쌓아 젠마이오우 소환 후 2회 공격. 후공 시 이펙트 베일러로 상대 턴을 묶습니다.",
            es: "Factory repone la mano, invoca los tres Lv1 y apila Zenmaity para Arsenal Zenmaioh de doble ataque. De segundo, Effect Veiler congela el turno rival.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "ダークワールド", en: "Dark World", ch: "暗世界", kr: "다크월드", es: "Dark World" },
          rating: "Even",
          note: {
            jp: "スノーマンイーターと大竜巻で相手の展開を削れる。先攻取りの駆け引きが鍵。",
            en: "Snowman Eater and Dust Tornado can strip Dark World's board; the fight for turn order matters.",
            ch: "雪人食者与大龙卷可削暗世界场面，先攻争夺是关键。",
            kr: "스노우맨 이터·대형 모래바람으로 다크월드 판을 깎을 수 있음. 선공 쟁탈이 관건.",
            es: "Snowman Eater y Dust Tornado pueden recortar el campo de Dark World; importa quién pega primero.",
          },
        },
        {
          opponent: { jp: "ギシキ", en: "Gishki", ch: "吉西基", kr: "기시키", es: "Gishki" },
          rating: "Favored",
          note: {
            jp: "速攻でギシキの罠展開を封じ、激流葬と次元幽閉で相手の水族を処理できる。",
            en: "Fast enough to beat Gishki's trap setup; Torrential Tribute and Dimensional Prison clean up their WATER monsters.",
            ch: "速度足以压制吉西基后场，激流葬与次元幽闭可清理其水族。",
            kr: "기시키 함정 전개 전에 압박, 격류장·차원유폐로 수족 처리 가능.",
            es: "Lo bastante rápido para adelantar el setup de trampas de Gishki; Torrential Tribute y Dimensional Prison limpian sus WATER.",
          },
        },
        {
          opponent: { jp: "Xセイバーズ", en: "X-Sabers", ch: "X剑士", kr: "X세이버즈", es: "X-Sabers" },
          rating: "Even",
          note: {
            jp: "エミトのサーチに注意しつつ、ゼンマイオウの連続攻撃で押し切る構図。",
            en: "Watch Emitt's searches, but Zenmaioh's repeated attacks usually overwhelm X-Sabers.",
            ch: "注意艾米特的检索，但风马王连续攻击通常能压过X剑士。",
            kr: "에미트 서치 주의, 하지만 젠마이오우 연속 공격이 보통 X세이버즈를 압도.",
            es: "Cuidado con las búsquedas de Emitt, pero los ataques repetidos de Zenmaioh suelen ganar.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("風アップ・サメ", "Wind-Up Shark", 3),
          c("風アップ・マジシャン", "Wind-Up Magician", 3),
          c("風アップ・ネズミ", "Wind-Up Rat", 3),
          c("風アップ・ウサギ", "Wind-Up Rabbit", 3),
          c("魔界発現世行きデスガイド", "Tour Guide from the Underworld", 2, "冥界的导游"),
          c("マックス・\"C\"", "Maxx \"C\"", 2),
          c("エフェクト・ヴェーラー", "Effect Veiler", 1, "效果遮蒙者"),
          c("クリッター", "Sangan", 1, "三眼怪"),
          c("冥府の使者ゴーズ", "Gorz the Emissary of Darkness", 1, "冥府之使者 格斯"),
        ],
        spells: [
          c("風アップ・ファクトリー", "Wind-Up Factory", 3),
          c("サイクロン", "Mystical Space Typhoon", 3, "旋风"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("精神支配", "Mind Control", 1),
          c("大嵐", "Heavy Storm", 1, "大岚"),
          c("月の書", "Book of Moon", 1, "月之书"),
          c("貪欲な壺", "Pot of Avarice", 1, "贪欲之壶"),
        ],
        traps: [
          c("奈落の落とし穴", "Bottomless Trap Hole", 2, "奈落的落穴"),
          c("次元幽閉", "Dimensional Prison", 2, "次元幽闭"),
          c("激流葬", "Torrential Tribute", 2, "激流葬"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
        ],
        extra: [
          c("風アップ・ゼンマイネス", "Wind-Up Zenmaines", 2),
          c("No.39 ユートピア", "Number 39: Utopia", 2),
          c("レヴィアイル・ザ・シー・ドラゴン", "Leviair the Sea Dragon", 2),
          c("テンポルポ・ザ・パーカッション・ジン", "Temtempo the Percussion Djinn", 1),
          c("No.17 リバイアサン・ドラゴン", "Number 17: Leviathan Dragon", 1),
          c("ティラス・キーパー・オブ・ジェネシス", "Tiras, Keeper of Genesis", 1),
          c("No.30 アシッド・ゴーレム", "Number 30: Acid Golem of Destruction", 1),
          c("Photon Papilloperative", "Photon Papilloperative", 1),
          c("No.20 ギガ・ブリリアント", "Number 20: Giga-Brilliant", 1),
          c("風アップ・アーセナル・ゼンマイオウ", "Wind-Up Arsenal Zenmaioh", 1),
          c("風アップ・キャリアー・ゼンマイティ", "Wind-Up Carrier Zenmaity", 1),
          c("アドレウス・キーパー・オブ・アルマゲドン", "Adreus, Keeper of Armageddon", 1),
        ],
        side: [
          c("スノーマンイーター", "Snowman Eater", 3, "雪人食者"),
          c("砂塵の大竜巻", "Dust Tornado", 3, "沙尘之大龙卷"),
          c("D.D.クロウ", "D.D. Crow", 2, "D.D.乌鸦"),
          c("トラップ・スタン", "Trap Stun", 2, "陷阱无力化"),
          c("脅威の咆哮", "Threatening Roar", 2),
          c("聖なるバリア －ミラーフォース－", "Mirror Force", 2, "神圣防护罩 -反射镜力-"),
          c("Kycoo the Ghost Destroyer", "Kycoo the Ghost Destroyer", 1),
        ],
      },
    },
    {
      slug: "dark-world-ycs-toronto-top8",
      tier: "Tier 2",
      region: "tcg",
      difficulty: 4,
      accentColor: "from-indigo-700 to-purple-900",
      tournamentResult: {
        placement: "ベスト8",
        placementLocalized: PLACEMENT_TOP8,
        tournamentName: "2012 YCS Toronto (TCG)",
        date: "2012/09/01",
        pilot: "Joseph Truong",
        sourceUrl: "https://shootingstardragon.wordpress.com/2012/09/04/ycs-toronto-decklists/",
        mainCount: 40,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "ダークワールド（YCSトロント8強・TCG）",
        en: "Dark World (YCS Toronto Top 8 · TCG)",
        ch: "暗世界（YCS多伦多八强·TCG）",
        kr: "다크월드 (YCS 토론토 8강·TCG)",
        es: "Dark World (Top 8 YCS Toronto · TCG)",
      },
      tagline: {
        jp: "グラファ・ブラウ・スノウを墓地から呼び戻し、大胆なる冒険と成金ゴブリンで手札を回す超加速ダーク",
        en: "Grapha, Broww and Snoww recur from the GY while Reckless Greed and Upstart Goblin cycle the hand — turbo Dark World",
        ch: "格拉法、布劳、斯诺从墓地复活，大胆冒险与成金哥布林循环手牌的超速暗世界",
        kr: "그라파·브라우·스노우를 묘지에서 되살리고 대담한 모험·성금 고블린으로 손패를 도는 초고속 다크",
        es: "Grapha, Broww y Snoww vuelven del cementerio mientras Reckless Greed y Upstart Goblin ciclan la mano",
      },
      overview: {
        jp: "YCSトロント8強のJoseph Truong選手のダークワールド構築。《闇の誘惑》から《グラファ・ドラゴン・ロード・オブ・ダークワールド》を展開し、《魔界発現世行きデスガイド》で《ブラウ》と《スノウ》をサーチ。《大胆なる冒険》3枚と《成金ゴブリン》3枚で手札を回し、《Dragged Down into the Grave》で相手の手札を削りながら殴り切る超加速型です。",
        en: "Joseph Truong's Top 8 Dark World. Allure of Darkness plus Grapha Dragon Lord of Dark World, then Tour Guide fetches Broww and Snoww. Triple Reckless Greed and Upstart Goblin keep cards flowing while Dragged Down into the Grave strips the opponent's hand before swinging for the win.",
        ch: "Joseph Truong的八强暗世界。暗之诱惑配合格拉法展开，冥界导游检索布劳与斯诺。3张大胆冒险+3张成金哥布林循环手牌，拖拽入墓削减对手手牌后强攻收尾。",
        kr: "Joseph Truong의 8강 다크월드. 암의 유혹으로 그라파 전개 후 지하세계 안내인으로 브라우·스노우 서치. 대담한 모험·성금 고블린 각 3장으로 손패를 돌리고 드래그드 다운으로 상대 핸드를 깎으며 밀어붙입니다.",
        es: "El Top 8 de Joseph Truong. Allure of Darkness + Grapha, y Tour Guide busca a Broww y Snoww. Triple Reckless Greed + Upstart Goblin ciclan la mano y Dragged Down into the Grave vacía la del rival antes del golpe final.",
      },
      strengths: {
        jp: [
          "手札を大量に回せるため初動の事故率が低い",
          "墓地からの復活で盤面維持力が高い",
          "相手の手札を削る効果が多く、ロングゲームに強い",
        ],
        en: [
          "Massive card draw makes bad hands rare",
          "GY recursion keeps the board alive through disruption",
          "Heavy hand-discard pressure wins long games",
        ],
        ch: [
          "大量抽牌降低起手事故",
          "墓地复活维持场面抗干扰",
          "多重弃牌削手，持久战占优",
        ],
        kr: [
          "대량 드로우로 초패 사고가 적음",
          "묘지 부활로 판 유지력이 높음",
          "상대 핸드 파괴가 많아 지구전에 강함",
        ],
        es: [
          "Muchísimo robo reduce las malas manos",
          "La resurrección desde cementerio aguanta la disrupción",
          "Gran presión de descarte gana partidas largas",
        ],
      },
      weaknesses: {
        jp: [
          "サイキック・オーバーロード系の妨害や《群雄割拠》の種族制限に注意",
          "手札が揃わないと展開が止まるため、序盤の事故に弱い",
        ],
        en: [
          "Watch Psychic-based lock cards and tribal locks like Rivalry of Warlords",
          "If the opening hand stalls, the whole engine can sputter",
        ],
        ch: [
          "注意灵魂系封锁与群雄割据的种族限制",
          "起手停滞时引擎容易熄火",
        ],
        kr: [
          "사이킥 계열 봉인과 부족 잠금(군웅할거 등) 주의",
          "초반 핸드가 막히면 엔진 전체가 멈춤",
        ],
        es: [
          "Cuidado con bloqueos Psychic y restricciones tribales como Rivalry of Warlords",
          "Si la mano inicial se atasca, todo el motor se apaga",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "闇の誘惑 → グラファ → 手下でブラウ・スノウサーチ",
            en: "Allure of Darkness → Grapha → Tour Guide fetches Broww & Snoww",
            ch: "暗之诱惑 → 格拉法 → 导游检索布劳与斯诺",
            kr: "암의 유혹 → 그라파 → 안내인으로 브라우·스노우 서치",
            es: "Allure of Darkness → Grapha → Tour Guide busca Broww y Snoww",
          },
          steps: {
            jp: "《闇の誘惑》で闇モンスターを墓地へ送り《グラファ・ドラゴン・ロード・オブ・ダークワールド》を特殊召喚。《魔界発現世行きデスガイド》で《ブラウ》と《スノウ》をサーチして並べ、《大胆なる冒険》と《成金ゴブリン》で手札を補充しながら《ドラッグド・ダウン・イントゥ・ザ・グレイブ》で相手の手札を削ります。",
            en: "Allure of Darkness dumps DARK monsters to special summon Grapha. Tour Guide fetches Broww and Snoww. Reckless Greed and Upstart Goblin refill the hand while Dragged Down into the Grave strips theirs.",
            ch: "暗之诱惑送暗怪入墓特殊召唤格拉法；导游检索布劳与斯诺。大胆冒险与成金哥布林补充手牌，同时拖拽入墓削减对手手牌。",
            kr: "암의 유혹으로 다크 몬스터를 묘지로 보내 그라파 소환. 안내인으로 브라우·스노우 서치 후 대담한 모험·성금 고블린으로 손패를 채우고 드래그드 다운으로 상대 핸드를 파괴합니다.",
            es: "Allure of Darkness manda DARK al cementerio e invoca a Grapha. Tour Guide busca a Broww y Snoww. Reckless Greed y Upstart Goblin repueblan tu mano mientras Dragged Down vacía la rival.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "風アップ", en: "Wind-Up", ch: "风召唤", kr: "윈드업", es: "Wind-Up" },
          rating: "Even",
          note: {
            jp: "手札を削り合う殴り合い。先攻でゼンマイオウを立てられると厳しい。",
            en: "A hand-stripping race; a fast first-turn Zenmaioh is dangerous for Dark World.",
            ch: "互削手牌的对攻；对手先攻立风马王则很危险。",
            kr: "핸드 파괴 맞교환 싸움. 선공 젠마이오우는 다크월드에 위협.",
            es: "Carrera de desgaste de manos; un Zenmaioh rápido en primer turno es peligroso.",
          },
        },
        {
          opponent: { jp: "六武衆", en: "Six Samurai", ch: "六武众", kr: "육무중", es: "Six Samurai" },
          rating: "Even",
          note: {
            jp: "戦士族をサイドに多く積んでシエンの殴りを抑える構成。先攻勝負が鍵。",
            en: "Heavy warrior hate in the side; winning the first turn usually decides it.",
            ch: "侧赛大量战士针对压制紫炎输出，先攻争夺是关键。",
            kr: "사이드에 전사족 메타를 두껍게 넣어 시엔 압박을 견제. 선공 쟁탈이 관건.",
            es: "Mucho hate a guerreros en side para frenar a Shi En; importa el primer turno.",
          },
        },
        {
          opponent: { jp: "HEROビート", en: "HERO Beat", ch: "英雄节拍", kr: "히어로 비트", es: "HERO Beat" },
          rating: "Favored",
          note: {
            jp: "手札を削る効果でジェミニ・スパークの安定性を崩し、長期戦に持ち込める。",
            en: "Discard pressure disrupts their Gemini Spark lines and favors the long game.",
            ch: "弃牌削手能打乱对方双子火花的稳定性，利于持久战。",
            kr: "핸드 파괴로 제미니 스파크 안정성을 무너뜨려 지구전 유리.",
            es: "La presión de descarte rompe sus líneas de Gemini Spark y favorece el juego largo.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("グラファ・ドラゴン・ロード・オブ・ダークワールド", "Grapha, Dragon Lord of Dark World", 3),
          c("ブラウ・ハンツマン・オブ・ダークワールド", "Broww, Huntsman of Dark World", 3),
          c("スノウ・アンライト・オブ・ダークワールド", "Snoww, Unlight of Dark World", 3),
          c("魔界発現世行きデスガイド", "Tour Guide from the Underworld", 2, "冥界的导游"),
          c("トランス・アークファイアンド", "Trance Archfiend", 2),
          c("ベイグ・ヴァンガード・オブ・ダークワールド", "Beiige, Vanguard of Dark World", 1),
        ],
        spells: [
          c("The Gates of Dark World", "The Gates of Dark World", 3),
          c("成金ゴブリン", "Upstart Goblin", 3),
          c("Dragged Down into the Grave", "Dragged Down into the Grave", 3),
          c("Dark World Dealings", "Dark World Dealings", 2),
          c("月の書", "Book of Moon", 1, "月之书"),
          c("闇の誘惑", "Allure of Darkness", 1, "暗之诱惑"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("おろかな埋葬", "Foolish Burial", 1, "愚蠢的埋葬"),
          c("手札抹殺", "Card Destruction", 1, "手札抹殺"),
          c("大嵐", "Heavy Storm", 1, "大岚"),
        ],
        traps: [
          c("大胆なる冒険", "Reckless Greed", 3),
          c("激流葬", "Torrential Tribute", 2, "激流葬"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
          c("Starlight Road", "Starlight Road", 1),
          c("Dark Smog", "Dark Smog", 1),
        ],
        extra: [
          c("E・HERO The シャイニング", "Elemental HERO the Shining", 1),
          c("ヘリオポリスの太陽神竜", "Hieratic Sun Dragon Overlord of Heliopolis", 1),
          c("Photon Papilloperative", "Photon Papilloperative", 1),
          c("エンシェント・フェアリー・ドラゴン", "Ancient Fairy Dragon", 1, "远古精灵龙"),
          c("スターダスト・ドラゴン", "Stardust Dragon", 1, "星尘龙"),
          c("No.C39 ユートピア・レイ", "Number C39: Utopia Ray", 1),
          c("テンポルポ・ザ・パーカッション・ジン", "Temtempo the Percussion Djinn", 1),
          c("No.30 アシッド・ゴーレム", "Number 30: Acid Golem of Destruction", 1),
          c("No.39 ユートピア", "Number 39: Utopia", 1),
          c("メイストローク・ザ・シンフォニー・ジン", "Maestroke the Symphony Djinn", 1),
          c("風アップ・ゼンマイネス", "Wind-Up Zenmaines", 1),
          c("No.17 リバイアサン・ドラゴン", "Number 17: Leviathan Dragon", 1),
          c("ジェムナイト・パール", "Gem-Knight Pearl", 1),
          c("レヴィアイル・ザ・シー・ドラゴン", "Leviair the Sea Dragon", 1),
          c("ムジュリズム・ザ・ストリング・ジン", "Muzurhythm the String Djinn", 1),
        ],
        side: [
          c("サイクロン", "Mystical Space Typhoon", 3, "旋风"),
          c("スキルドレイン", "Skill Drain", 2, "技能抽取"),
          c("ツイスター", "Twister", 2, "龙卷"),
          c("Royal Decree", "Royal Decree", 2),
          c("Dark World Dealings", "Dark World Dealings", 1),
          c("Eradicator Epidemic Virus", "Eradicator Epidemic Virus", 1),
          c("光を封じる魔法陣", "Light-Imprisoning Mirror", 1),
          c("Deck Devastation Virus", "Deck Devastation Virus", 1),
          c("Fabled Raven", "Fabled Raven", 1),
          c("Dark Smog", "Dark Smog", 1),
        ],
      },
    },
    {
      slug: "hero-beat-ycs-toronto-top16",
      tier: "Tier 2",
      region: "tcg",
      difficulty: 2,
      accentColor: "from-sky-500 to-blue-700",
      tournamentResult: {
        placement: "ベスト16",
        placementLocalized: PLACEMENT_TOP16,
        tournamentName: "2012 YCS Toronto (TCG)",
        date: "2012/09/01",
        pilot: "Sean Montague",
        sourceUrl: "https://shootingstardragon.wordpress.com/2012/09/04/ycs-toronto-decklists/",
        mainCount: 40,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "HEROビート（YCSトロント16強・TCG）",
        en: "HERO Beat (YCS Toronto Top 16 · TCG)",
        ch: "英雄节拍（YCS多伦多16强·TCG）",
        kr: "히어로 비트 (YCS 토론토 16강·TCG)",
        es: "HERO Beat (Top 16 YCS Toronto · TCG)",
      },
      tagline: {
        jp: "ジェミニ・スパークとミラクル・フュージョンでE・HERO The シャイニングを最速で立てる王道ビート",
        en: "Gemini Spark plus Miracle Fusion slam Elemental HERO the Shining for the fastest possible boss monster",
        ch: "双子火花与奇迹融合最快登场元素英雄之闪耀的王道打击",
        kr: "제미니 스파크·미라클 퓨전으로 엘리멘탈 히어로 더 샤이닝을 최속으로 세우는 정통 비트",
        es: "Gemini Spark + Miracle Fusion bajan a Elemental HERO the Shining lo antes posible",
      },
      overview: {
        jp: "YCSトロント16強のSean Montague選手のHEROビート構築。《エレメンタル・ヒーロー・ネオス・アリウス》3枚を軸に《ジェミニ・スパーク》と《ミラクル・フュージョン》で《E・HERO The シャイニング》を展開。後攻でも《E－エマージェンシー・コール》でネオスを呼び、サイドの《超融合》で相手のモンスターを利用した捲り返しも狙います。",
        en: "Sean Montague's Top 16 HERO Beat. Three Neos Alius feed Gemini Spark and Miracle Fusion into Elemental HERO the Shining. Going second, E - Emergency Call revives Neos, and sided Super Polymerization turns the opponent's monsters against them.",
        ch: "Sean Montague的16强英雄节拍。3张奈奥斯阿留斯配合双子火花与奇迹融合登场元素英雄之闪耀；后攻用E-紧急呼叫复活奈奥斯，侧赛超融合可借对手怪物翻盘。",
        kr: "Sean Montague의 16강 히어로 비트. 네오스 알리우스 3장을 축으로 제미니 스파크·미라클 퓨전으로 더 샤이닝 전개. 후공 시 E-비상호출로 네오스를 부활시키고 사이드 초융합으로 역전도 노립니다.",
        es: "El Top 16 de Sean Montague. Tres Neos Alius alimentan Gemini Spark y Miracle Fusion hacia Elemental HERO the Shining. De segundo, E - Emergency Call revive a Neos y Super Polymerization de side gira los monstruos rivales.",
      },
      strengths: {
        jp: [
          "シャイニングを最速で立てられ、先攻制圧力が高い",
          "構築がシンプルで扱いやすく、事故率が低い",
          "サイドの超融合で後攻からの大逆転が狙える",
        ],
        en: [
          "Shining comes down fast for strong first-turn pressure",
          "Simple, consistent shell with few bad hands",
          "Sided Super Polymerization enables big comebacks going second",
        ],
        ch: [
          "闪耀登场快，先攻压制力强",
          "构筑简单稳定，事故率低",
          "侧赛超融合可后攻大逆转",
        ],
        kr: [
          "샤이닝을 최속으로 세워 선공 압박이 강함",
          "구조가 단순해 핸드 사고가 적음",
          "사이드 초융합으로 후공 대역전 가능",
        ],
        es: [
          "Shining baja rápido con gran presión de primer turno",
          "Estructura simple y consistente, pocas malas manos",
          "Super Polymerization de side permite remontadas yendo segundo",
        ],
      },
      weaknesses: {
        jp: [
          "展開が単調で、妨害カードに弱い",
          "レベル4縛りのない相手の速攻に押されることがある",
        ],
        en: [
          "Linear setup is vulnerable to disruption",
          "Can get run over by unrestricted aggressive decks",
        ],
        ch: [
          "展开单一，怕干扰卡",
          "可能被无等级限制的速攻压制",
        ],
        kr: [
          "전개가 단조로워 방해 카드에 약함",
          "레벨 제한 없는 공격형에 밀릴 수 있음",
        ],
        es: [
          "Montaje lineal vulnerable a la disrupción",
          "Puede ser superado por mazos agresivos sin límite de nivel",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "ネオス・アリウス → ジェミニ・スパーク → シャイニング",
            en: "Neos Alius → Gemini Spark → Elemental HERO the Shining",
            ch: "奈奥斯阿留斯 → 双子火花 → 元素英雄之闪耀",
            kr: "네오스 알리우스 → 제미니 스파크 → 더 샤이닝",
            es: "Neos Alius → Gemini Spark → Elemental HERO the Shining",
          },
          steps: {
            jp: "《エレメンタル・ヒーロー・ネオス・アリウス》を召喚し《エレメンタル・ヒーロー・ストラトス》等を墓地へ。《ジェミニ・スパーク》でエクシーズ化した後、《ミラクル・フュージョン》で《E・HERO The シャイニング》を融合召喚し、一気に殴り切ります。",
            en: "Summon Neos Alius, send Stratos and friends to the GY, Gemini Spark makes the Xyz, then Miracle Fusion brings down Elemental HERO the Shining for the final push.",
            ch: "召唤奈奥斯阿留斯，送斯特拉托斯等入墓；双子火花作超量后，奇迹融合召唤元素英雄之闪耀终结对局。",
            kr: "네오스 알리우스 소환 후 스트라토스 등을 묘지로, 제미니 스파크로 엑시즈화하고 미라클 퓨전으로 더 샤이닝을 융합 소환해 끝냅니다.",
            es: "Invoca Neos Alius, manda a Stratos y cía al cementerio, Gemini Spark hace el Xyz y Miracle Fusion baja a Elemental HERO the Shining para cerrar.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "ドラグニティ", en: "Dragunity", ch: "龙骑兵", kr: "드래그니티", es: "Dragunity" },
          rating: "Even",
          note: {
            jp: "次元幽閉で竜騎士の展開を止められるが、レベルの自由度で押し返されることも。",
            en: "Dimensional Prison can stop Dragunity plays, but their level freedom can push back.",
            ch: "次元幽闭能阻止龙骑兵展开，但其等级自由度可能反扑。",
            kr: "차원유폐로 드래그니티 전개를 막을 수 있으나 레벨 자유도로 반격당할 수 있음.",
            es: "Dimensional Prison puede frenar a Dragunity, pero su libertad de niveles puede responder.",
          },
        },
        {
          opponent: { jp: "ギシキ", en: "Gishki", ch: "吉西基", kr: "기시키", es: "Gishki" },
          rating: "Favored",
          note: {
            jp: "速攻でギシキの後場構築を許さず、シャイニングの打点で押し切れる。",
            en: "Fast enough to prevent Gishki's backrow setup and close with Shining's damage.",
            ch: "速度足以不给吉西基组后场机会，靠闪耀打点收尾。",
            kr: "기시키 후반 구축을 허용하지 않고 샤이닝 화력으로 종결 가능.",
            es: "Suficientemente rápido para impedir el setup de Gishki y cerrar con el daño de Shining.",
          },
        },
        {
          opponent: { jp: "カラクリ", en: "Karakuri", ch: "机械", kr: "카라쿠리", es: "Karakuri" },
          rating: "Unfavored",
          note: {
            jp: "耐久戦になると分が悪い。後攻時はサイドのスノーマンイーターで相手のXyzを削る必要がある。",
            en: "Long games favor Karakuri; going second you need Snowman Eater to strip their Xyz.",
            ch: "持久战不利；后攻需靠侧赛雪人食者削减对方超量。",
            kr: "지구전은 불리. 후공 시 사이드 스노우맨 이터로 상대 엑시즈를 깎아야 함.",
            es: "Las partidas largas favorecen a Karakuri; de segundo necesitas Snowman Eater para recortar sus Xyz.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("エレメンタル・ヒーロー・ネオス・アリウス", "Elemental HERO Neos Alius", 3),
          c("サンダー・キング・レイオウ", "Thunder King Rai-Oh", 3, "雷王"),
          c("マックス・\"C\"", "Maxx \"C\"", 2),
          c("冥府の使者ゴーズ", "Gorz the Emissary of Darkness", 1, "冥府之使者 格斯"),
          c("エレメンタル・ヒーロー・ストラトス", "Elemental HERO Stratos", 1),
          c("クルセイダー・オブ・エンディミオン", "Crusader of Endymion", 1),
        ],
        spells: [
          c("ジェミニ・スパーク", "Gemini Spark", 3),
          c("ミラクル・フュージョン", "Miracle Fusion", 3),
          c("強欲で謙虚な壺", "Pot of Duality", 2, "强欲而谦虚之壶"),
          c("E－エマージェンシー・コール", "E - Emergency Call", 2),
          c("増援", "Reinforcement of the Army", 1, "增援"),
          c("ソウル・テイカー", "Soul Taker", 1),
          c("大嵐", "Heavy Storm", 1, "大岚"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
        ],
        traps: [
          c("次元幽閉", "Dimensional Prison", 3, "次元幽闭"),
          c("ヒーロー・ブラスト", "Hero Blast", 2),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("奈落の落とし穴", "Bottomless Trap Hole", 2, "奈落的落穴"),
          c("激流葬", "Torrential Tribute", 2, "激流葬"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
          c("Starlight Road", "Starlight Road", 1),
          c("強制転移装置", "Compulsory Evacuation Device", 1),
        ],
        extra: [
          c("E・HERO The シャイニング", "Elemental HERO the Shining", 2),
          c("エレメンタル・ヒーロー・グレート・トルネード", "Elemental HERO Great Tornado", 1),
          c("エレメンタル・ヒーロー・ガイア", "Elemental HERO Gaia", 1),
          c("エレメンタル・ヒーロー・エスクリド", "Elemental HERO Escuridao", 1),
          c("エレメンタル・ヒーロー・ノヴァ・マスター", "Elemental HERO Nova Master", 1),
          c("エレメンタル・ヒーロー・アブソリュート・ゼロ", "Elemental HERO Absolute Zero", 1),
          c("キメラテック・フォートレス・ドラゴン", "Chimeratech Fortress Dragon", 1, "混沌战士 -开辟的使者-"),
          c("スターダスト・ドラゴン", "Stardust Dragon", 1, "星尘龙"),
          c("ブレイド・アーマー・ニンジャ", "Blade Armor Ninja", 1),
          c("No.39 ユートピア", "Number 39: Utopia", 1),
          c("Photon Papilloperative", "Photon Papilloperative", 1),
          c("メイストローク・ザ・シンフォニー・ジン", "Maestroke the Symphony Djinn", 1),
          c("ジェムナイト・パール", "Gem-Knight Pearl", 1),
          c("ヒーロー・チャンピオン・エクスカリバー", "Heroic Champion - Excalibur", 1),
        ],
        side: [
          c("超融合", "Super Polymerization", 2),
          c("影を封じる魔法陣", "Shadow-Imprisoning Mirror", 2),
          c("群雄割拠", "Rivalry of Warlords", 2, "群雄割据"),
          c("スノーマンイーター", "Snowman Eater", 2, "雪人食者"),
          c("ニードル・セーリング", "Needle Ceiling", 2),
          c("サイバー・ドラゴン", "Cyber Dragon", 2, "电子龙"),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("スキルドレイン", "Skill Drain", 1, "技能抽取"),
        ],
      },
    },
    {
      slug: "karakuri-psychic-ycs-toronto-top32",
      tier: "Tier 3",
      region: "tcg",
      difficulty: 4,
      accentColor: "from-stone-500 to-stone-700",
      tournamentResult: {
        placement: "ベスト32",
        placementLocalized: PLACEMENT_TOP32,
        tournamentName: "2012 YCS Toronto (TCG)",
        date: "2012/09/01",
        pilot: "Joonhyuk Park",
        sourceUrl: "https://shootingstardragon.wordpress.com/2012/09/04/ycs-toronto-decklists/",
        mainCount: 40,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "カラクリ・サイキック（YCSトロント32強・TCG）",
        en: "Karakuri Psychic (YCS Toronto Top 32 · TCG)",
        ch: "机械灵魂（YCS多伦多32强·TCG）",
        kr: "카라쿠리 사이킥 (YCS 토론토 32강·TCG)",
        es: "Karakuri Psychic (Top 32 YCS Toronto · TCG)",
      },
      tagline: {
        jp: "カラクリ戦士とサイキック・コマンダー・サイバー・ドラゴンを組み合わせた多角的ハイブリッド",
        en: "Karakuri warriors fused with a Psychic Commander + Cyber Dragon engine — a multi-angle hybrid",
        ch: "机械战士结合灵魂指挥官与电子龙引擎的多角混合构筑",
        kr: "카라쿠리 전사와 사이킥 커맨더·사이버 드래곤 엔진을 결합한 다각형 하이브리드",
        es: "Guerreros Karakuri combinados con un motor Psychic Commander + Cyber Dragon",
      },
      overview: {
        jp: "YCSトロント32強のJoonhyuk Park選手のカラクリ・サイキック混合構築。《カラクリ・ソルジャー mdl236「ニサム」》3枚を軸に《緊急脱出》で《サイキック・コマンダー》を展開し、《簡易融合》で《サイバー・ドラゴン》と融合。《カラクリ・ショーグン mdl00「ブレイ」》と《カラクリ・スチール・ショーグン mdl00X「ブレイド」》をXyzに重ねてフィニッシュします。",
        en: "Joonhyuk Park's Top 32 Karakuri Psychic hybrid. Triple Karakuri Soldier mdl 236 'Nisamu' anchor the board, Emergency Teleport brings in Psychic Commander, and Instant Fusion fuses Cyber Dragon. Karakuri Shogun and Steel Shogun mdl 00X 'Bureido' stack as Xyz finishers.",
        ch: "Joonhyuk Park的32强机械灵魂混合构筑。3张机械士兵尼萨姆为轴，紧急脱出展开灵魂指挥官，简易融合融合电子龙；机械将军与钢铁将军叠作超量终结。",
        kr: "Joonhyuk Park의 32강 카라쿠리 사이킥 하이브리드. 카라쿠리 솔저 니사무 3장이 축이고 긴급탈출로 사이킥 커맨더 전개, 간이융합으로 사이버 드래곤 융합. 카라쿠리 쇼군·강철 쇼군을 엑시즈로 쌓아 마무리합니다.",
        es: "El Top 32 de Joonhyuk Park: Karakuri + Psychic. Tres Karakuri Soldier Nisamu anclan el campo, Emergency Teleport trae a Psychic Commander y Instant Fusion fusiona a Cyber Dragon. Karakuri Shogun y Bureido cierran como Xyz.",
      },
      strengths: {
        jp: [
          "複数の展開ルートを持ち、手札事故に強い",
          "サイバー・ドラゴンとの相性が良く、ドロー面でも安定",
          "カラクリの耐久とサイキックの展開を両立できる",
        ],
        en: [
          "Multiple lines of play reduce dead-hand risk",
          "Synergy with Cyber Dragon keeps card advantage flowing",
          "Combines Karakuri's staying power with Psychic's tempo",
        ],
        ch: [
          "多条展开路线，抗起手事故",
          "与电子龙配合好，抽牌稳定",
          "兼顾机械耐久与灵魂速度",
        ],
        kr: [
          "여러 전개 루트로 핸드 사고에 강함",
          "사이버 드래곤과 궁합이 좋아 드로우 안정",
          "카라쿠리 지구전과 사이킥 템포를 겸비",
        ],
        es: [
          "Varias líneas de juego reducen las malas manos",
          "Buena sinergia con Cyber Dragon mantiene el robo",
          "Combina la resistencia de Karakuri con el tempo Psychic",
        ],
      },
      weaknesses: {
        jp: [
          "両テーマの要求を満たす必要があり、マリガン依存度がやや高い",
          "展開が複雑で操作ミスが起きやすい上級者向け構築",
        ],
        en: [
          "Needs pieces from both themes, so mulligan decisions matter",
          "Complex lines make it an expert-level build",
        ],
        ch: [
          "需同时满足两主题条件，换起手依赖度较高",
          "展开复杂，属于高手向构筑",
        ],
        kr: [
          "두 테마 조건을 모두 채워야 해 멀리건 의존도가 높음",
          "전개가 복잡해 고수용 빌드",
        ],
        es: [
          "Necesita piezas de ambos temas; las decisiones de mano inicial importan",
          "Líneas complejas, un build para expertos",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "緊急テレポート → コマンダー → 簡易融合でサイバー・ドラゴン",
            en: "Emergency Teleport → Commander → Instant Fusion Cyber Dragon",
            ch: "紧急脱出 → 指挥官 → 简易融合电子龙",
            kr: "긴급탈출 → 커맨더 → 간이융합 사이버 드래곤",
            es: "Emergency Teleport → Commander → Instant Fusion Cyber Dragon",
          },
          steps: {
            jp: "《緊急脱出》で《サイキック・コマンダー》を墓地から特殊召喚し《サイバー・ドラゴン》を手札に戻して《簡易融合》で再召喚。並行してカラクリ戦士を展開し、《カラクリ・ショーグン mdl00「ブレイ」》と《カラクリ・スチール・ショーグン mdl00X「ブレイド」》をX素材に重ねてフィニッシュします。",
            en: "Emergency Teleport revives Psychic Commander, bounces Cyber Dragon to hand for Instant Fusion re-summon. Meanwhile Karakuri warriors come down, and Karakuri Shogun plus Steel Shogun mdl 00X 'Bureido' finish as stacked Xyz.",
            ch: "紧急脱出从墓地特殊召唤灵魂指挥官，将电子龙 bounce 回手再以简易融合召唤；同时展开机械战士，机械将军与钢铁将军叠作超量终结。",
            kr: "긴급탈출로 사이킥 커맨더 소생, 사이버 드래곤을 손으로 되돌려 간이융합으로 재소환. 카라쿠리 전사를 펼치고 쇼군·브레이도를 엑시즈 소재로 쌓아 마무리합니다.",
            es: "Emergency Teleport revive a Psychic Commander, devuelve Cyber Dragon a la mano para Instant Fusion. Los guerreros Karakuri bajan y Shogun + Bureido cierran apilados como Xyz.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "HEROビート", en: "HERO Beat", ch: "英雄节拍", kr: "히어로 비트", es: "HERO Beat" },
          rating: "Unfavored",
          note: {
            jp: "速攻のシャイニングに押されやすい。サイドのサイバー・ドラゴンとスキルドレイン系の対策が必要。",
            en: "Fast Shining beats this down; need the sided Cyber Dragon and Skill Drain answers ready.",
            ch: "容易被闪耀速攻压制，需要侧赛电子龙与技能抽取应对。",
            kr: "빠른 샤이닝에 밀리기 쉬움. 사이드 사이버 드래곤·스킬드레인 대응 필요.",
            es: "El Shining rápido puede pasar por encima; hacen falta Cyber Dragon y Skill Drain de side.",
          },
        },
        {
          opponent: { jp: "ギシキ", en: "Gishki", ch: "吉西基", kr: "기시키", es: "Gishki" },
          rating: "Even",
          note: {
            jp: "機械族の壁でギシキの展開を抑えつつ、コマンダーの展開力で押し返す構図。",
            en: "Machine-type bodies can slow Gishki while Commander's tempo pushes back.",
            ch: "机械族场面可拖慢吉西基，同时靠指挥官展开反压。",
            kr: "기계족 전개로 기시키를 늦추고 커맨더 템포로 반격하는 그림.",
            es: "Los cuerpos Machine frenan a Gishki mientras el tempo de Commander responde.",
          },
        },
        {
          opponent: { jp: "風アップ", en: "Wind-Up", ch: "风召唤", kr: "윈드업", es: "Wind-Up" },
          rating: "Even",
          note: {
            jp: "Xyz同士の殴り合い。ファクトリーのドロー力に対しこちらは展開の多角性で勝負。",
            en: "Xyz-on-Xyz brawl; Factory's draw is offset by this deck's multiple angles of attack.",
            ch: "超量对超量的对攻；工厂抽牌之外，本构筑靠多角展开抗衡。",
            kr: "엑시즈끼리의 난타전. 팩토리 드로우에 대해 다각 전개로 승부.",
            es: "Pelea Xyz contra Xyz; el robo de Factory se compensa con los múltiples ángulos de este mazo.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("Karakuri Komachi mdl 224 \"Ninishi\"", "Karakuri Komachi mdl 224 \"Ninishi\"", 2),
          c("Karakuri Watchdog mdl 313 \"Saizan\"", "Karakuri Watchdog mdl 313 \"Saizan\"", 1),
          c("Karakuri Strategist mdl 248 \"Nishipachi\"", "Karakuri Strategist mdl 248 \"Nishipachi\"", 1),
          c("Karakuri Merchant mdl 177 \"Inashichi\"", "Karakuri Merchant mdl 177 \"Inashichi\"", 2),
          c("Karakuri Ninja mdl 919 \"Kuick\"", "Karakuri Ninja mdl 919 \"Kuick\"", 2),
          c("Karakuri Soldier mdl 236 \"Nisamu\"", "Karakuri Soldier mdl 236 \"Nisamu\"", 3),
          c("サイバー・ドラゴン", "Cyber Dragon", 2, "电子龙"),
          c("サイキック・コマンダー", "Psychic Commander", 3),
          c("冥府の使者ゴーズ", "Gorz the Emissary of Darkness", 1, "冥府之使者 格斯"),
          c("マックス・\"C\"", "Maxx \"C\"", 1),
          c("エフェクト・ヴェーラー", "Effect Veiler", 1, "效果遮蒙者"),
        ],
        spells: [
          c("大嵐", "Heavy Storm", 1, "大岚"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("禁じられた聖槍", "Forbidden Lance", 1, "禁忌的圣枪"),
          c("月の書", "Book of Moon", 1, "月之书"),
          c("簡易融合", "Instant Fusion", 2, "简易融合"),
          c("貪欲な壺", "Pot of Avarice", 1, "贪欲之壶"),
          c("緊急脱出", "Emergency Teleport", 3),
        ],
        traps: [
          c("奈落の落とし穴", "Bottomless Trap Hole", 2, "奈落的落穴"),
          c("激流葬", "Torrential Tribute", 2, "激流葬"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("Starlight Road", "Starlight Road", 1),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
        ],
        extra: [
          c("サイバー・サウルス", "Cyber Saurus", 2),
          c("キメラテック・フォートレス・ドラゴン", "Chimeratech Fortress Dragon", 1, "混沌战士 -开辟的使者-"),
          c("A・O・J カタストル", "Ally of Justice Catastor", 1, "正义盟军 灾亡兽"),
          c("ナチュル・ビースト", "Naturia Beast", 1, "大地神兽"),
          c("ブラック・ローズ・ドラゴン", "Black Rose Dragon", 1, "黑蔷薇龙"),
          c("Karakuri Shogun mdl 00 \"Burei\"", "Karakuri Shogun mdl 00 \"Burei\"", 2),
          c("スターダスト・ドラゴン", "Stardust Dragon", 1, "星尘龙"),
          c("スクラップ・ドラゴン", "Scrap Dragon", 1, "废铁龙"),
          c("Karakuri Steel Shogun mdl 00X \"Bureido\"", "Karakuri Steel Shogun mdl 00X \"Bureido\"", 2),
          c("No.17 リバイアサン・ドラゴン", "Number 17: Leviathan Dragon", 1),
          c("風アップ・ゼンマイネス", "Wind-Up Zenmaines", 1),
          c("ギア・ギガントX", "Gear Gigant X", 1),
        ],
        side: [
          c("エフェクト・ヴェーラー", "Effect Veiler", 1, "效果遮蒙者"),
          c("マックス・\"C\"", "Maxx \"C\"", 1),
          c("サンダー・キング・レイオウ", "Thunder King Rai-Oh", 2, "雷王"),
          c("ソウル・テイカー", "Soul Taker", 1),
          c("サイクロン", "Mystical Space Typhoon", 1, "旋风"),
          c("次元幽閉", "Dimensional Prison", 2, "次元幽闭"),
          c("御前試合", "Gozen Match", 2),
          c("転生の予言", "The Transmigration Prophecy", 2, "转生的预言"),
          c("影を封じる魔法陣", "Shadow-Imprisoning Mirror", 2),
          c("群雄割拠", "Rivalry of Warlords", 2, "群雄割据"),
        ],
      },
    },
    ...FORMAT_1209_EXTRA_DECKS,
    ...FORMAT_1209_MORE_DECKS,
  ],
  essays: [
    {
      id: "1209-xyz-tempo",
      title: {
        jp: "【1209環境考察】大嵐復帰とショック・ルーラーがもたらした「先攻制圧 vs 後攻捲り」の進化",
        en: "[1209 Theory] Heavy Storm & Shock Master — How 1209 Accelerated Yu-Gi-Oh! Tempo",
        ch: "【1209环境考察】大岚回归与色之支配者：1209如何加速游戏王竞技节奏",
        kr: "[1209 환경 고찰] 태풍 복귀와 쇼크 마스터가 가져온 선공 제압 vs 후공 돌파의 진화",
        es: "[Teoría 1209] Tormenta Fuerte y Amo del Choque: Cómo 1209 Aceleró el Ritmo de Yu-Gi-Oh!",
      },
      summary: {
        jp: "1103環境との決定的な違いである「大嵐ケア」と、熱波亭・グリモCSで勝つためのバック除去枚数（サイク3＋ナイトショット2〜3）を解説します。",
        en: "Comparing 1103's slow backrow grind against 1209's explosive Xyz turns and the modern 3 MST + 2–3 Night Beam standard.",
        ch: "对比1103的慢速红坑拉锯，深入剖析1209环境的大岚防备与现代实战中3旋风+2~3夜摄的构筑标准。",
        kr: "1103과의 결정적 차이인 태풍 케어와 열파정·그리모 CS 우승 덱의 후열 제거 매수 기준을 해설합니다.",
        es: "Comparando el juego lento de 1103 frente a los turnos Xyz explosivos y el estándar de 3 Tifón + 2–3 Rayo Nocturno.",
      },
      paragraphs: {
        jp: [
          "1103環境から約1年半後の1209環境では、《大嵐》が制限カードとして復帰したことで、無防備な3〜4伏せが一瞬でゲームエンドに繋がるリスクが生まれました。実際の熱波亭・グリモCS上位構築を見ても、《サイクロン》×3＋《ナイト・ショット》×2〜3＋《大嵐》という厚い魔法罠除去が標準装備となっています。",
          "同時に、ゼンマイの《No.16 色の支配者ショック・ルーラー》や白インフェルニティの《煉獄龍 オーガ・ドラグーン》、海皇水精鱗のワンキルなど1ターンの爆発力が飛躍的に向上しているため、《エフェクト・ヴェーラー》と《増殖するG》の打ちどころが勝敗を分けます。",
        ],
        en: [
          "With Heavy Storm back at 1 in 1209 Format, blindly setting four traps is no longer safe. Across Neppatei and Grimoire CS winning lists, 3 MST + 2–3 Night Beam + Heavy Storm has become the competitive baseline.",
          "Meanwhile, Shock Master lockdowns, White Infernity boards, and Pure Mermail OTKs dramatically raise single-turn lethality—making Effect Veiler and Maxx \"C\" timing the highest-skill expression in the format.",
        ],
        ch: [
          "相比1103环境，1209环境大岚重回限制，盲目多盖后场随时可能被一卡翻盘。从热波亭与Grimoire CS上位卡表可见，3旋风+2~3夜摄+大岚已成为主流标配。",
          "与此同时，发条色支、白永火炼狱龙与纯海皇水精鳞的高爆发，使效果遮蒙者与增殖的G的交坑时机成为1209最具深度的竞技看点。",
        ],
        kr: [
          "1209 환경에서는 태풍 복귀로 무방비한 3~4세트가 위험해졌으며, 실제 열파정·그리모 CS 입상 덱들도 싸이크론 3 + 나이트 샷 2~3 + 태풍을 표준으로 채용합니다.",
          "동시에 쇼크 마스터·연옥룡 오우거 드라군·순수 머메일의 폭발력 덕분에 뵐러와 증식의 G 타이밍이 승패를 가릅니다.",
        ],
        es: [
          "Con Tormenta Fuerte a 1 en 1209, los campeones de Neppatei y Grimoire CS adoptan 3 Tifón + 2–3 Rayo Nocturno + Tormenta Fuerte como estándar.",
          "Al mismo tiempo, Amo del Choque, Dragón Ogro del Vacío y Pure Mermail disparan la letalidad, haciendo clave el timing de hand traps.",
        ],
      },
    },
    {
      id: "1209-meta-triangle",
      title: {
        jp: "【1209最新メタ考察】ジェネクス抜き純水精鱗・天璣採用セイクリッド＆ゼンマイが示す現代ゲートボールの到達点",
        en: "[Modern 1209 Meta] Pure Mermail, Tenki Constellar & 4-Axis Fire Fist — Today's Gateball Frontier",
        ch: "【现代1209环境考察】去次时代纯水精鳞与天玑星圣/发条展现的构筑进化",
        kr: "[현대 1209 메타 고찰] 제넥스 배제 순수 머메일과 천기 세이크리드·태엽이 보여주는 진화",
        es: "[Meta 1209 Actual] Pure Mermail sin Genex y el Motor Tenki en Constellar y Wind-Up",
      },
      summary: {
        jp: "2012年当時からさらに洗練された現代1209ゲートボールの構築トレンドと、サイドボード（スカル・マイスター／オーバースペック／ソウルドレイン）を解説します。",
        en: "How modern 1209 players refined 2012 theory—and why Skull Meister, Overworked, and Soul Drain dominate side decks.",
        ch: "解析现代1209复古牌手对2012年理论的深度进化，以及骷髅大王、超载与灵魂抽取为何统治副卡。",
        kr: "2012년 당시보다 한층 진화한 현대 1209 구축 트렌드와 스컬 마이스터·오버 스펙·소울 드레인 사이드 전략을 해설합니다.",
        es: "Cómo los duelistas modernos refinaron la teoría de 2012 y por qué Maestro Calavera, Sobrecargado y Drenaje de Almas dominan el Side Deck.",
      },
      paragraphs: {
        jp: [
          "熱波亭やグリモCSの結果が示す通り、現代1209環境は2012年当時の定石から大きく進化しています。代表例が「ジェネクス・ウンディーネを不採用にした40枚純海皇水精鱗」であり、事故要因を削ってランク4軸を強化することで天敵の《ヴェルズ・オピオン》すら乗り越える完成度に達しました。",
          "サイドデッキでは《ソウルドレイン》《次元の裂け目》に加え、水精鱗・インフェルニティに効く《スカル・マイスター》や、炎星・セイクリッド・ヴェルズに刺さる《オーバースペック》の採用が急増しています。",
        ],
        en: [
          "As Neppatei and Grimoire CS results prove, modern 1209 has evolved far beyond 2012 stock lists. Cutting Genex Undine for 40-card Pure Mermail eliminated bricks and gave Mermail Rank 4 outs to Evilswarm Ophion.",
          "In side decks, Skull Meister (against Mermail/Infernity) and Overworked (punishing Tenki-boosted Fire Fist/Constellar/Wind-Up) have surged alongside Soul Drain and Dimensional Fissure.",
        ],
        ch: [
          "热波亭与Grimoire CS的战绩证明，现代1209环境已大幅超越2012年当年的定式。最典型的例子便是舍弃次时代轴的40张纯海皇水精鳞，凭借稳定R4打法甚至能正面抗衡入魔龙祖。",
          "副卡方面，除了灵魂抽取与次元裂缝，针对水精鳞与永火的骷髅大王、针对天玑加攻体系的超载（Overworked）投入率正迅速攀升。",
        ],
        kr: [
          "열파정과 그리모 CS 결과가 보여주듯 현대 1209는 2012년 당시보다 훨씬 정교해졌습니다. 제넥스를 뺀 40장 순수 해황 머메일은 말림을 없애고 랭크 4 돌파력을 높여 오피온마저 정면 돌파합니다.",
          "사이드에서는 소울 드레인·차원의 틈에 더해 스컬 마이스터와 오버 스펙 채용이 크게 늘고 있습니다.",
        ],
        es: [
          "Los resultados de Neppatei y Grimoire CS demuestran cuánto ha evolucionado 1209 desde 2012: Pure Mermail de 40 cartas sin Genex elimina atascos y supera incluso a Ofión mediante Rango 4.",
          "En los Side Decks destacan Maestro Calavera y Sobrecargado junto a los clásicos Drenaje de Almas y Fisura Dimensional.",
        ],
      },
    },
  ],
};
