import { Locale } from "@/types/content";

/**
 * 手動登録アフィリエイトリンク（A8.net / もしもアフィリエイト / 楽天 など）
 *
 * A8.net の管理画面で提携済みプログラムの「広告リンク」を開き、
 * テキストリンクの URL（https://px.a8.net/svt/ejp?a8mat=... の部分）を url に貼るだけで
 * トップ・記事・デッキ解説ページの「PR」ボックスに自動で表示されます。
 *
 *   {
 *     title: "◯◯ 遊戯王シングル買取",
 *     desc: "カードを高価買取。査定は無料。",
 *     cta: "公式サイトを見る",
 *     url: "https://px.a8.net/svt/ejp?a8mat=XXXXXXXX",
 *     badge: "PR / 買取",
 *     locales: ["jp"],
 *   }
 *
 * ※ 提携が承認されたプログラムのリンクだけを登録してください。
 * ※ 楽天アフィリエイトは審査通過後に、同じ形式で追加できます。
 */
export interface ManualAffiliate {
  title: string;
  desc: string;
  cta: string;
  url: string;
  badge: string;
  locales: Locale[];
}

export const MANUAL_AFFILIATES: ManualAffiliate[] = [];
