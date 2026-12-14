"use client";

import { useEffect, useRef } from "react";
import { MONETIZE_CONFIG } from "@/lib/monetize";
import { Locale } from "@/types/content";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Google AdSense ディスプレイ広告枠。
 * NEXT_PUBLIC_ADSENSE_CLIENT_ID とスロットIDが両方設定されたときだけ描画されます
 * （審査前は何も表示されず、レイアウトも崩れません）。
 */
export function AdSlot({ locale, slot }: { locale: Locale; slot: "inline" | "article" }) {
  const clientId = MONETIZE_CONFIG.adsenseClientId;
  const slotId =
    slot === "article" ? MONETIZE_CONFIG.adsenseSlotArticle : MONETIZE_CONFIG.adsenseSlotInline;
  const pushed = useRef(false);

  useEffect(() => {
    if (!clientId || !slotId || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blocker or script not ready */
    }
  }, [clientId, slotId]);

  if (!clientId || !slotId) return null;

  return (
    <aside aria-label="Advertisement" className="my-2">
      <div className="mb-1.5 text-center font-mono text-[10px] tracking-[0.3em] text-muted">
        {locale === "jp" ? "広告" : locale === "ch" ? "广告" : locale === "kr" ? "광고" : "ADVERTISEMENT"}
      </div>
      <ins
        className="adsbygoogle block min-h-[100px] overflow-hidden border border-line bg-surface-2/50"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
