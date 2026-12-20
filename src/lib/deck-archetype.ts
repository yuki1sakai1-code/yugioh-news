import type { Locale } from "@/types/content";

export interface ArchetypeDef {
  id: string;
  /** Matched against the deck's JP name and slug (first match wins). */
  match: RegExp;
  label: Record<Locale, string>;
}

const L = (jp: string, en: string, ch: string, kr: string, es: string): Record<Locale, string> =>
  ({ jp, en, ch, kr, es }) as Record<Locale, string>;

// Order matters: more specific families first.
export const ARCHETYPES: ArchetypeDef[] = [
  { id: "gadget", match: /ガジェット|gadget|マシンナーズ|machina|machine|マキナ|offering-gadget/i, label: L("ガジェット/マシンナーズ", "Gadget / Machina", "机械/卡通", "가젯/머시너리", "Gadget / Machina") },
  { id: "gravekeeper", match: /墓守|gravekeeper/i, label: L("墓守", "Gravekeeper's", "守墓", "묘지기", "Gravekeeper's") },
  { id: "six-samurai", match: /六武衆|six-?samurai/i, label: L("六武衆", "Six Samurai", "六武众", "육무중", "Six Samurai") },
  { id: "blackwing", match: /BF(?!杯)|ブラックフェザー|blackwing/i, label: L("BF", "Blackwing", "黑羽", "BF", "Blackwing") },
  { id: "hero", match: /HERO|ヒーロー|ジェミナイ|hero|gemini/i, label: L("HERO", "HERO", "英雄", "HERO", "HERO") },
  { id: "agent", match: /代行天使|代行者|agent/i, label: L("代行天使", "Agent", "代行天使", "대행천사", "Agent") },
  { id: "tg", match: /TG|テックジーナス|tech-?genus|plant/i, label: L("TG", "T.G.", "TG", "TG", "T.G.") },
  { id: "dark-world", match: /暗黒界|dark-?world/i, label: L("暗黒界", "Dark World", "暗黑界", "암흑계", "Dark World") },
  { id: "geargia", match: /ギアギア|geargia|スキドレ|skill-?drain|ギアバレー/i, label: L("ギアギア/スキドレ", "Geargia / Skill Drain", "齿轮/技能抽取", "기어기아/스킬드레인", "Geargia / Skill Drain") },
  { id: "infernity", match: /インフェルニティ|infernity/i, label: L("インフェルニティ", "Infernity", "永火", "인페르니티", "Infernity") },
  { id: "mermail", match: /海皇|水精鱗|mermail|atlantean/i, label: L("海皇水精鱗", "Mermail", "海皇水精鳞", "해황 수정린", "Mermail") },
  { id: "hieratic", match: /聖刻|hieratic/i, label: L("聖刻", "Hieratic", "圣刻", "성각", "Hieratic") },
  { id: "lightsworn", match: /ライトロード|lightsworn/i, label: L("ライトロード", "Lightsworn", "光道", "라이트로드", "Lightsworn") },
  { id: "chaos", match: /カオス|chaos/i, label: L("カオス", "Chaos", "混沌", "카오스", "Chaos") },
  { id: "wind-up", match: /ゼンマイ|wind-?up|風アップ/i, label: L("ゼンマイ", "Wind-Up", "发条", "태엽", "Wind-Up") },
  { id: "karakuri", match: /カラクリ|karakuri/i, label: L("カラクリ", "Karakuri", "机巧", "카라쿠리", "Karakuri") },
  { id: "psychic", match: /サイキック|psychic/i, label: L("サイキック", "Psychic", "念动力", "사이킥", "Psychic") },
  { id: "fire-fist", match: /炎星|fire-?fist/i, label: L("炎星", "Fire Fist", "炎星", "염성", "Fire Fist") },
  { id: "evilswarm", match: /ヴェルズ|evilswarm|evil-?swarm|ベルズ/i, label: L("ヴェルズ", "Evilswarm / Vylon", "邪虫/维尔兹", "베르즈", "Evilswarm") },
  { id: "constellar", match: /セイクリッド|constellar/i, label: L("セイクリッド", "Constellar", "圣星", "세이크리드", "Constellar") },
  { id: "dragunity", match: /ドラグニティ|dragunity/i, label: L("ドラグニティ", "Dragunity", "龙骑", "드래그니티", "Dragunity") },
  { id: "fish", match: /フィッシュ|fish/i, label: L("フィッシュ", "Fish", "鱼", "피시", "Fish") },
  { id: "x-saber", match: /セイバー|saber/i, label: L("X-セイバー", "X-Saber", "X-剑士", "X-세이버", "X-Saber") },
  { id: "zombie", match: /ゾンビ|zombie/i, label: L("ゾンビ", "Zombie", "不死族", "좀비", "Zombie") },
  { id: "gladiator", match: /剣闘獣|gladiator/i, label: L("剣闘獣", "Gladiator Beast", "剑斗兽", "검투수", "Gladiator Beast") },
  { id: "scrap", match: /スクラップ|scrap/i, label: L("スクラップ", "Scrap", "废铁", "스크랩", "Scrap") },
  { id: "worm", match: /ワーム|worm/i, label: L("ワーム", "Worm", "蠕虫", "웜", "Worm") },
  { id: "flamvell", match: /フレムベル|flamvell/i, label: L("フレムベル", "Flamvell", "焰神", "플램벨", "Flamvell") },
  { id: "tengu", match: /天狗|tengu|junk|ジャンク|ドッペル|quick-?junk/i, label: L("天狗/ジャンク", "Tengu / Junk", "天狗/废品", "텐구/정크", "Tengu / Junk") },
  { id: "dino-rabbit", match: /ラギア|rabbit|ラビット|dino/i, label: L("恐竜ラギア", "Dino Rabbit", "恐龙兔", "공룡 라기아", "Dino Rabbit") },
  { id: "quick-jund", match: /ジャンド|jund/i, label: L("クイックジャンド", "Quickdraw Jund", "快抽", "퀵 준드", "Quickdraw Jund") },
  { id: "frog", match: /カエル|frog/i, label: L("カエル", "Frog Monarchs", "青蛙", "개구리", "Frog Monarchs") },
  { id: "inzektor", match: /甲虫装機|inzektor/i, label: L("甲虫装機", "Inzektor", "甲虫装机", "갑충장기", "Inzektor") },
];

export const OTHER_ARCHETYPE: ArchetypeDef = {
  id: "other",
  match: /$^/,
  label: L("その他", "Other", "其他", "기타", "Otros"),
};

export function archetypeOf(deck: { slug: string; name: { jp: string } }): ArchetypeDef {
  const hay = `${deck.name.jp} ${deck.slug}`;
  return ARCHETYPES.find((a) => a.match.test(hay)) ?? OTHER_ARCHETYPE;
}
