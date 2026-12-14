import type { Metadata } from "next";
import Script from "next/script";
import { MONETIZE_CONFIG } from "@/lib/monetize";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DUEL CHRONICLE | 遊戯王最新情報・1103/1209環境考察 (JP/EN/CH/KR/ES)",
    template: "%s | DUEL CHRONICLE",
  },
  description:
    "遊戯王OCG・マスターデュエル最新情報を日・英・中・韓・西の5言語でわかりやすく発信。1103環境・1209環境のデッキレシピや考察も完全網羅。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const adsenseId = MONETIZE_CONFIG.adsenseClientId;

  return (
    <html lang="ja" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
        {adsenseId && (
          <Script
            id="adsense-script"
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
          />
        )}
        {children}
      </body>
    </html>
  );
}
