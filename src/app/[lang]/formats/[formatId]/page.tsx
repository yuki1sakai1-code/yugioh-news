import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { HelpCircle, Layers } from "lucide-react";
import { FormatHubClient } from "@/components/FormatHubClient";
import { getFormatData } from "@/lib/content";
import { isValidLocale, LOCALES, UI_STRINGS } from "@/lib/i18n";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildFormatCollectionJsonLd,
  buildLocalizedUrl,
  buildPageMetadata,
} from "@/lib/seo";
import { Locale } from "@/types/content";
import { EGYPT_IMG } from "@/lib/egypt-images";

const FORMAT_FAQS: Record<"1103" | "1209", Record<Locale, { q: string; a: string }[]>> = {
  "1103": {
    jp: [
      {
        q: "遊戯王の1103環境（ゲートボール）とは何ですか？",
        a: "2011年3月1日適用のOCGリミットレギュレーション（大嵐禁止・ハリケーン制限・王宮の弾圧制限）で対戦する過去環境（ゲートボール）フォーマットです。罠の読み合いとシンクロ・初期エクシーズの中速戦が魅力で、現在も「寒波亭」などの大型CSが定期開催されています。",
      },
      {
        q: "1103環境で使えるカードの範囲は？",
        a: "OCGでは2011年2月25日までに発売されたカードが使用可能で、最新弾は「オーバー・ラッシュ・パック2」「クイーンズ・ナイト」まで。シンクロ・融合・儀式・通常・特殊召喚すべての召喚方法が使え、エクシーズは《エヴォルカイザー・ラギア》《No.16 色の支配者ショック・ルーラー》などランク3〜4の初期個体が主流です。",
      },
      {
        q: "1103環境のリミットレギュレーションの要点は？",
        a: "禁止は《大嵐》《強欲な壺》《死のデッキ破壊ウイルス》《王家の神殿》《天使の施し》など。制限は《ハリケーン》《王宮の弾圧》《死者蘇生》《月の書》《ブラック・ホール》など。準制限は《サイクロン》《神の警告》《王家の生け贄》《奈落の落とし穴》などです。最大の特徴は《大嵐》禁止で、バック除去は《サイクロン》2枚と《砂塵の大竜巻》が中心になります。",
      },
      {
        q: "1103環境の最強・優勝候補デッキは何ですか？",
        a: "寒波亭など最新の実戦CSでは、墓守・クイックジャンド（罠0枚構築）・HEROビート（異次元の女戦士型）・兎ラギア（6バニラ型）・代行天使・TGガジェットの6大アーキタイプが優勝〜ベスト4の常連となっています。",
      },
      {
        q: "1103環境は初心者でも始めやすいですか？",
        a: "はい。テキスト量が現代OCGよりシンプルで、1ターンの展開も長すぎないため復帰勢・初心者にも人気です。まずは扱いやすく勝率も高い「兎ラギア」や「HEROビート」「TGガジェット」から組むのがおすすめです。",
      },
      {
        q: "1103環境と1209環境の違いは？大会はありますか？",
        a: "1209環境は2012年9月のリミットレギュレーションで《大嵐》が制限に復帰し、カードプールも拡大したより速い環境です。1103の主要大会は「寒波亭」シリーズで、エリア予選から個人戦CSまで定期開催されており、このページには実際の優勝・準優勝・ベスト4レシピを掲載しています。",
      },
    ],
    en: [
      {
        q: "What is Yu-Gi-Oh! 1103 Format?",
        a: "1103 Format is the March 2011 OCG retro format (Heavy Storm banned, Giant Trunade & Royal Oppression limited). Celebrated for skill-testing trap mindgames and Synchro/early Xyz midrange battles, it hosts major events like Kanpatei CS in Japan.",
      },
      {
        q: "Which cards are legal in 1103 Format?",
        a: "OCG cards released through February 25, 2011 are legal (through Over-Rush Pack 2 and Queen's Night). Every summoning method works — Synchro, Fusion, Ritual, Normal and Special — and early Rank 3–4 Xyz like Evolzar Lagia and Number 16: Shock Master dominate.",
      },
      {
        q: "What are the key 1103 banlist rules?",
        a: "Forbidden: Heavy Storm, Pot of Greed, Crush Card Virus, Temple of the Kings. Limited: Giant Trunade, Royal Oppression, Monster Reborn, Book of Moon. Semi-limited: Mystical Space Typhoon, Solemn Warning, Royal Tribute. The Heavy Storm ban defines the format — backrow removal centers on 2 Typhoons and Dust Tornado.",
      },
      {
        q: "What are the best winning decks in modern 1103 Format?",
        a: "Recent Kanpatei CS winners and Top 4 decks include Gravekeeper's, Zero-Trap Quickdraw Junk Doppel, D.D. Warrior Lady HERO Beat, 6-Vanilla Dino Rabbit (Lagia), Herald Agents, and 47-Card TG Gadget.",
      },
      {
        q: "Is 1103 Format beginner-friendly?",
        a: "Yes. Card text is simpler than modern OCG and turns don't drag, making it popular with returning and new players. Start with forgiving, high-win-rate builds like Dino Rabbit, HERO Beat or TG Gadget.",
      },
      {
        q: "How does 1103 differ from 1209? Are there tournaments?",
        a: "1209 uses the September 2012 list: Heavy Storm returns at 1 and the card pool expands into a faster format. 1103's main circuit is the Kanpatei CS series — this page features real 1st/2nd/Top-4 decklists from those events.",
      },
    ],
    ch: [
      {
        q: "什么是游戏王 1103 环境（复古赛制）？",
        a: "1103 环境指采用 2011 年 3 月 OCG 禁限卡表（大岚禁止、飓风与王宫的弹压限制）的经典复古环境。以极高深度的红坑博弈与同调中速对战闻名，日本「寒波亭」等大型赛事至今定期举办。",
      },
      {
        q: "1103 环境可以使用哪些卡牌？",
        a: "OCG 2011 年 2 月 25 日前发售的卡牌均可使用（截至超速包装2与皇后之夜）。同调、融合、仪式、通常与特殊召唤全部可用，超量以拉基亚、No.16 震动主宰等 3～4 星初期个体为主流。",
      },
      {
        q: "1103 环境的禁限卡表要点是什么？",
        a: "禁止：大岚、强欲之壶、死之卡组破坏病毒、王家的神殿等；限制：飓风、王宫的弹压、死者苏生、月之书、黑洞等；准限制：旋风、神之警告、王家的牲祭、奈落的落穴等。大岚禁止是环境的核心，后场处理主要靠 2 张旋风与沙尘之大龙卷。",
      },
      {
        q: "当前 1103 环境最强的上位卡组有哪些？",
        a: "根据近期寒波亭实战战报，守墓、无坑快抽废二、女战士英雄节拍、6凡骨兔龙、宣告者代行天使与 47 张 TG 齿轮是冠亚四强常客。",
      },
      {
        q: "1103 环境适合新手吗？",
        a: "适合。卡文比现代 OCG 简洁、单回合展开不过长，回归玩家与新手都很受欢迎。建议从胜率高、上手快的兔龙、英雄节拍或 TG 齿轮开始构筑。",
      },
      {
        q: "1103 与 1209 环境有何区别？有赛事吗？",
        a: "1209 使用 2012 年 9 月卡表，大岚回归限制且卡池扩大、节奏更快。本页收录寒波亭 CS 系列实际冠亚军与四强卡表，赛事长期定期举办。",
      },
    ],
    kr: [
      {
        q: "유희왕 1103 환경(게이트볼)이란 무엇인가요?",
        a: "2011년 3월 OCG 금제(태풍 금지·허리케인 제한·왕궁의 탄압 제한)로 플레이하는 레트로 환경입니다. 함정 심리전과 싱크로·초기 엑시즈 밸런스가 뛰어나 일본 '한파정' 등 대형 대회가 꾸준히 열립니다.",
      },
      {
        q: "1103 환경에서 사용 가능한 카드는 무엇인가요?",
        a: "2011년 2월 25일까지 OCG 발매 카드(오버러시 팩2·퀸즈 나이트까지)를 사용합니다. 싱크로·융합·의식·통상·특수 소환 모두 가능하며, 엑시즈는 에볼카이저 라기아·No.16 쇼크 마스터 등 랭크 3~4 초기체가 주류입니다.",
      },
      {
        q: "1103 환경의 금제 포인트는 무엇인가요?",
        a: "금지: 태풍·욕심쟁이 항아리·죽음의 덱 파괴 바이러스·왕가의 신전 등. 제한: 허리케인·왕궁의 탄압·몬스터 리봉·문 오브 문·블랙홀 등. 반제한: 싸이크론·신의 경고·왕가의 제물·나락의 낙화 등. 태풍 금지가 핵심이며, 후열 처리는 싸이크론 2장과 모래 먼지의 대룡권이 중심입니다.",
      },
      {
        q: "1103 환경의 대표 우승 덱은 무엇인가요?",
        a: "최신 한파정 입상 결과 기준 묘지기, 노함정 퀵 정크도플, 여전사 히어로 비트, 6바닐라 토끼 라기아, 대행천사, TG 가제트가 최상위권을 형성하고 있습니다.",
      },
      {
        q: "1103 환경은 초보자도 시작하기 쉬운가요?",
        a: "네. 현대 OCG보다 카드 텍스트가 단순하고 턴 전개도 길지 않아 복귀 유저·초보자에게 인기가 많습니다. 승률이 높고 다루기 쉬운 토끼 라기아·히어로 비트·TG 가제트부터 시작하는 것을 추천합니다.",
      },
      {
        q: "1103과 1209 환경의 차이점과 대회는 무엇인가요?",
        a: "1209는 2012년 9월 금제로 태풍이 제한으로 복귀하고 카드 풀이 확대된 더 빠른 환경입니다. 1103의 주요 대회는 '한파정' 시리즈이며, 이 페이지에 실제 우승·준우승·4강 레시피를 수록했습니다.",
      },
    ],
    es: [
      {
        q: "¿Qué es el Formato 1103 de Yu-Gi-Oh!?",
        a: "El Formato 1103 usa la lista OCG de marzo 2011 (Tormenta Fuerte prohibida, Trunade y Opresión Real a 1). Destaca por la estrategia con trampas y duelos Sincro/Xyz equilibrados.",
      },
      {
        q: "¿Qué cartas son legales en 1103?",
        a: "Cartas OCG publicadas hasta el 25 de febrero de 2011 (Over-Rush Pack 2 y Queen's Night). Todos los métodos de invocación están permitidos y dominan los Xyz tempranos Rank 3-4 como Evolzar Lagia y Number 16: Shock Master.",
      },
      {
        q: "¿Cuáles son las reglas clave del banlist de 1103?",
        a: "Prohibidas: Tormenta Fuerte, Olla de la Avaricia, Virus de Destrucción de Cartas, Templo de los Reyes. Limitadas: Trunade Gigante, Opresión Real, Monster Reborn, Book of Moon. Semilimitadas: Tifón del Espacio Místico, Solemn Warning, Royal Tribute. La prohibición de Tormenta Fuerte define el formato.",
      },
      {
        q: "¿Cuáles son los mejores decks actuales de 1103?",
        a: "En torneos recientes de Kanpatei destacan Gravekeeper's, Quickdraw Junk Doppel sin trampas, HERO Beat con D.D. Warrior Lady, Dino Rabbit 6-Vanilla, Agents y TG Gadget.",
      },
      {
        q: "¿Es 1103 adecuado para principiantes?",
        a: "Sí. Los textos son más simples que el OCG moderno y las partidas no se alargan, por lo que atrae a jugadores que vuelven. Se recomienda empezar con Dino Rabbit, HERO Beat o TG Gadget.",
      },
      {
        q: "¿En qué se diferencia 1103 de 1209? ¿Hay torneos?",
        a: "1209 usa la lista de septiembre 2012: Tormenta Fuerte vuelve a 1 y el pool se amplía. El circuito principal de 1103 es la serie Kanpatei CS; esta página incluye listas reales de 1.º, 2.º y Top 4.",
      },
    ],
  },
  "1209": {
    jp: [
      {
        q: "遊戯王の1209環境（2012年9月）とは？1103環境との違いは？",
        a: "2012年9月1日適用のOCGリミットレギュレーション環境です。1103環境との最大の違いは《大嵐》の制限復帰とエクシーズ召喚の本格化で、ゲームスピードと1ターンの爆発力が大きく向上しています。",
      },
      {
        q: "1209環境で使えるカードの範囲は？",
        a: "OCGでは2012年8月31日までに発売されたカードが使用可能で、最新弾は「タクティカル・エボリューション」「破械創世」まで。エクシーズはランク3〜7まで幅広く、儀式・融合・シンクロ・エクシーズの4つの主要展開手段がすべて揃う、征竜・魔導直前の最終形に近い環境です。",
      },
      {
        q: "1209環境のリミットレギュレーションの要点は？",
        a: "《大嵐》は制限に復帰し、《グローアップ・バルブ》《レスキューキャット》《未来融合》《天使の施し》などが禁止入り。制限には《真六武衆－シエン》《フォーミュラ・シンクロン》《レッドアイズ・ダークネスメタルドラゴン》などが並びます。速さに対してドロー・サーチ制限が厳しく、1ターンの展開が1103より一段階大きいのが特徴です。",
      },
      {
        q: "1209環境の最新大会（熱波亭・グリモCS）で優勝しているデッキは？",
        a: "熱波亭3度優勝の「純海皇水精鱗（40枚・ジェネクス抜き）」、グリモCS優勝の「白インフェルニティ」、熱波亭優勝の「天璣型ゼンマイ」のほか、セイクリッド・ヴェルズ・4軸炎星がトップメタを形成しています。",
      },
      {
        q: "1209環境は初心者でも始めやすいですか？",
        a: "展開速度は1103より速く難易度はやや高めですが、構築自体は明快です。事故が少なく扱いやすい「海皇水精鱗（マーメイル）」や「セイクリッド」から始めるのがおすすめで、上位構築はこのページの実戦レシピを参考にできます。",
      },
      {
        q: "TCG（海外）版の1209環境のデッキも見られますか？",
        a: "はい。このページにはOCGの熱波亭・グリモCSの実戦レシピに加え、2012年9月に開催されたYCS Torontoなど海外大会のTCGデッキレシピも掲載しています。カード画像はTCG版のものを使用しています。",
      },
    ],
    en: [
      {
        q: "What is Yu-Gi-Oh! 1209 Format and how does it differ from 1103?",
        a: "1209 Format uses the September 2012 OCG banlist—the final golden era before Dragon Ruler & Spellbook. Heavy Storm returns at 1 and Rank 3–7 Xyz monsters accelerate gameplay dramatically compared to 1103.",
      },
      {
        q: "Which cards are legal in 1209 Format?",
        a: "OCG cards released through August 31, 2012 (through Tactical Evolution and Breakthrough of the Creation). All four engines — Ritual, Fusion, Synchro and Xyz Ranks 3–7 — are fully developed, making it the last golden era before Dragons and Spellbooks.",
      },
      {
        q: "What are the key 1209 banlist rules?",
        a: "Heavy Storm returns to 1, while Glow-Up Bulb, Rescue Rabbit, Future Fusion and Graceful Charity are forbidden. Limited includes Legendary Six Samurai - Shi En, Formula Synchron and Red-Eyes Darkness Metal Dragon. The format rewards explosive single-turn plays with tight draw/search restrictions.",
      },
      {
        q: "Which decks win modern 1209 tournaments (Neppatei & Grimoire CS)?",
        a: "Top winning lists include 40-Card Pure Atlantean Mermail, Tenki Wind-Up, Black Garden White Infernity, Safe Zone Constellar, Evilswarm, and 4-Axis Fire Fist.",
      },
      {
        q: "Is 1209 Format beginner-friendly?",
        a: "It plays faster than 1103 and is slightly harder, but builds are straightforward. Atlantean Mermail and Constellar are forgiving starting points; proven tournament lists are on this page.",
      },
      {
        q: "Can I see TCG (overseas) 1209 decklists too?",
        a: "Yes. Alongside OCG Neppatei and Grimoire CS results, this page features TCG decklists from overseas events like YCS Toronto (September 2012), with TCG card images.",
      },
    ],
    ch: [
      {
        q: "什么是游戏王 1209 环境？与 1103 有何区别？",
        a: "1209 环境指 2012 年 9 月 OCG 卡表，是征龙魔导时代前的最后黄金期。相比 1103，大岚回归限制且超量怪兽全面成熟，对局节奏更快、爆发力更强。",
      },
      {
        q: "1209 环境可以使用哪些卡牌？",
        a: "OCG 2012 年 8 月 31 日前发售的卡牌均可使用（截至战术进化与破械创世）。仪式、融合、同调与 3～7 星超量全部成熟，是征龙与魔导出现前的最终形态。",
      },
      {
        q: "1209 环境的禁限卡表要点是什么？",
        a: "大岚回归限制，成长的鳞茎、救援兔、未来融合、天使的施舍等禁止。限制包括真六武衆-紫炎、方程式同调士、红眼黑金龙等。单回合展开比 1103 更大，抽牌与检索限制更严。",
      },
      {
        q: "现代 1209 赛事（热波亭・Grimoire CS）主流冠军卡组有哪些？",
        a: "包括 40 张纯海皇水精鳞、天玑发条、黑花园白永火、安全地带星圣、入魔与 4 轴炎星。",
      },
      {
        q: "1209 环境适合新手吗？",
        a: "节奏比 1103 快、难度略高，但构筑思路清晰。海皇水精鳞与星圣容错率高、适合入门，上位构筑可参考本页实战卡表。",
      },
      {
        q: "可以看到 TCG（海外）版的 1209 卡组吗？",
        a: "可以。本页除 OCG 热波亭・Grimoire CS 实战卡表外，还收录了 2012 年 9 月 YCS 多伦多等海外赛事的 TCG 卡组，配有 TCG 卡图。",
      },
    ],
    kr: [
      {
        q: "유희왕 1209 환경이란 무엇이며 1103과 어떤 차이가 있나요?",
        a: "2012년 9월 OCG 금제 환경으로, 정룡·마도 직전의 황금기입니다. 1103과 달리 태풍이 제한으로 복귀하고 엑시즈 소환이 본격화되어 전개 속도와 폭발력이 크게 올라갑니다.",
      },
      {
        q: "1209 환경에서 사용 가능한 카드는 무엇인가요?",
        a: "2012년 8월 31일까지 OCG 발매 카드(택티컬 에볼루션·브레이크 스루 더 크리에이션까지)를 사용합니다. 의식·융합·싱크로·랭크 3~7 엑시즈가 모두 성숙한, 정룡·마도 직전의 최종 형태 환경입니다.",
      },
      {
        q: "1209 환경의 금제 포인트는 무엇인가요?",
        a: "태풍이 제한으로 복귀하고 글로우업 벌브·구조 토끼·미래 융합·천사의 자비 등이 금지됩니다. 제한에는 진육무 시엔·포뮬러 싱크론·레드아이즈 다크니스 메탈 드래곤 등이 포함됩니다. 한 턴 전개가 1103보다 크고 드로우·서치 제한이 엄격합니다.",
      },
      {
        q: "최신 1209 대회(열파정·그리모 CS) 우승 덱은 무엇인가요?",
        a: "40장 순수 해황 머메일, 천기 태엽, 블랙 가든 백 인페르니티, 세이크리드, 벨즈, 4축 염성이 최상위 메타를 이끌고 있습니다.",
      },
      {
        q: "1209 환경은 초보자도 시작하기 쉬운가요?",
        a: "1103보다 전개가 빨라 난이도는 약간 높지만 구성은 명확합니다. 사고가 적은 해황 머메일·세이크리드부터 시작하는 것을 추천하며, 상위 구성은 이 페이지의 실전 레시피를 참고하세요.",
      },
      {
        q: "TCG(해외) 버전 1209 덱도 볼 수 있나요?",
        a: "네. OCG 열파정·그리모 CS 실전 레시피 외에 2012년 9월 YCS 토론토 등 해외 대회의 TCG 덱 레시피도 TCG 카드 이미지와 함께 수록했습니다.",
      },
    ],
    es: [
      {
        q: "¿Qué es el Formato 1209 y en qué se diferencia de 1103?",
        a: "1209 corresponde a la lista OCG de septiembre 2012. A diferencia de 1103, Tormenta Fuerte regresa a 1 y los monstruos Xyz aceleran el ritmo competitivo.",
      },
      {
        q: "¿Qué cartas son legales en 1209?",
        a: "Cartas OCG publicadas hasta el 31 de agosto de 2012 (Tactical Evolution y Breakthrough of the Creation). Ritual, Fusión, Sincro y Xyz Rank 3-7 están completamente desarrollados: la última era dorada antes de Dragones y Spellbooks.",
      },
      {
        q: "¿Cuáles son las reglas clave del banlist de 1209?",
        a: "Tormenta Fuerte vuelve a 1; Glow-Up Bulb, Rescue Rabbit, Future Fusion y Graceful Charity quedan prohibidas. Limitadas incluyen Legendary Six Samurai - Shi En, Formula Synchron y Red-Eyes Darkness Metal Dragon. El formato premia expansiones explosivas con estrictas restricciones de robo y búsqueda.",
      },
      {
        q: "¿Qué decks ganan hoy en 1209 (Neppatei y Grimoire CS)?",
        a: "Pure Atlantean Mermail (40 cartas), Wind-Up con Tenki, White Infernity, Constellar, Evilswarm y 4-Axis Fire Fist lideran los Top Cut.",
      },
      {
        q: "¿Es 1209 adecuado para principiantes?",
        a: "Juega más rápido que 1103 y es algo más difícil, pero las construcciones son claras. Atlantean Mermail y Constellar son buenos puntos de partida; las listas ganadoras están en esta página.",
      },
      {
        q: "¿Puedo ver también decks TCG (internacionales) de 1209?",
        a: "Sí. Además de los resultados OCG de Neppatei y Grimoire CS, esta página incluye decks TCG de eventos internacionales como YCS Toronto (septiembre 2012), con imágenes de cartas TCG.",
      },
    ],
  },
};

const FORMAT_IDS = ["1103", "1209"] as const;

export function generateStaticParams() {
  const params: { lang: string; formatId: string }[] = [];
  for (const lang of LOCALES) {
    for (const formatId of FORMAT_IDS) {
      params.push({ lang, formatId });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; formatId: string }>;
}): Promise<Metadata> {
  const { lang, formatId } = await params;
  if (!isValidLocale(lang) || (formatId !== "1103" && formatId !== "1209")) {
    return {};
  }
  const format = getFormatData(formatId);
  return buildPageMetadata({
    locale: lang,
    title: format.title[lang],
    description: format.heroDescription[lang],
    pathWithoutLocale: `/formats/${formatId}`,
    keywords:
      formatId === "1103"
        ? ["1103環境", "遊戯王 1103 デッキ", "TG代行天使", "代償ガジェット", "ジャンド", "1103 format"]
        : ["1209環境", "遊戯王 1209 デッキ", "ゼンマイ", "海皇水精鱗", "暗黒界", "1209 format"],
  });
}

export default async function FormatPage({
  params,
}: {
  params: Promise<{ lang: string; formatId: string }>;
}) {
  const { lang, formatId } = await params;
  if (!isValidLocale(lang) || (formatId !== "1103" && formatId !== "1209")) {
    notFound();
  }

  const format = getFormatData(formatId);
  const otherFormatId = formatId === "1103" ? "1209" : "1103";
  const t = UI_STRINGS[lang];
  const faqs = FORMAT_FAQS[formatId][lang];
  const collectionJsonLd = buildFormatCollectionJsonLd(format, lang);
  const faqJsonLd = buildFaqJsonLd(faqs);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.nav.home, url: buildLocalizedUrl(lang, "/") },
    { name: format.title[lang], url: buildLocalizedUrl(lang, `/formats/${formatId}`) },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-10">
        {/* Semantic Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
        >
          <Link href={`/${lang}`} className="hover:text-indigo-600 dark:hover:text-indigo-400">
            {t.nav.home}
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {format.title[lang]}
          </span>
        </nav>
      {/* Header Banner */}
      <header className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-6 sm:p-10 text-white shadow-sm">
        <img
          src={formatId === "1103" ? EGYPT_IMG.sphinx : EGYPT_IMG.philae}
          alt={format.title[lang]}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <img
          src="/images/bmg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute -bottom-6 -right-4 hidden w-32 rotate-6 rounded-xl opacity-25 shadow-2xl sm:block md:w-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40" />
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                formatId === "1103"
                  ? "bg-amber-500/25 text-amber-200 border border-amber-400/40"
                  : "bg-cyan-500/25 text-cyan-200 border border-cyan-400/40"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              OCG {formatId} GATEBALL FORMAT
            </span>

            {/* Quick Switch between 1103 and 1209 */}
            <div className="flex items-center gap-2 text-xs font-bold">
              <Link
                href={`/${lang}/formats/1103`}
                className={`rounded-lg px-3 py-1.5 transition-colors ${
                  formatId === "1103"
                    ? "bg-amber-500 text-white"
                    : "bg-white/10 text-slate-200 hover:bg-white/20"
                }`}
              >
                1103
              </Link>
              <Link
                href={`/${lang}/formats/1209`}
                className={`rounded-lg px-3 py-1.5 transition-colors ${
                  formatId === "1209"
                    ? "bg-cyan-600 text-white"
                    : "bg-white/10 text-slate-200 hover:bg-white/20"
                }`}
              >
                1209
              </Link>
            </div>
          </div>

          <h1 className="mt-4 text-2xl sm:text-4xl font-black tracking-tight text-white">
            {format.title[lang]}
          </h1>
          <p className="mt-2 text-sm sm:text-base font-semibold text-amber-300">
            {format.subtitle[lang]}
          </p>
          <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-200">
            {format.heroDescription[lang]}
          </p>

          <div className="mt-5">
            <Link
              href={`/${lang}/formats/${otherFormatId}`}
              className="text-xs font-bold text-slate-300 hover:text-white underline underline-offset-4"
            >
              → {otherFormatId === "1209" ? "1209 Format" : "1103 Format"}
            </Link>
          </div>
        </div>
      </header>

      <FormatHubClient locale={lang} format={format} otherFormat={getFormatData(otherFormatId)} />

      {/* SEO FAQ Section (matches FAQPage JSON-LD) */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
          <HelpCircle className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          {lang === "jp"
            ? `${formatId}環境 よくある質問（FAQ）`
            : lang === "ch"
            ? `${formatId}环境 常见问题（FAQ）`
            : lang === "kr"
            ? `${formatId} 환경 자주 묻는 질문 (FAQ)`
            : lang === "es"
            ? `Preguntas Frecuentes del Formato ${formatId} (FAQ)`
            : `${formatId} Format Frequently Asked Questions (FAQ)`}
        </h2>
        <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
          {faqs.map((item, idx) => (
            <details key={idx} className="group py-4" open={idx === 0}>
              <summary className="cursor-pointer list-none font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center justify-between gap-2">
                <span>Q. {item.q}</span>
                <span className="text-indigo-500 text-xs group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>
      </div>
    </>
  );
}
