import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { MONETIZE_CONFIG } from "@/lib/monetize";
import { buildOrganizationJsonLd, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#2b78ab" },
    { media: "(prefers-color-scheme: dark)", color: "#2b78ab" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  manifest: "/manifest.webmanifest",
  title: {
    default: "DUEL CHRONICLE | 遊戯王最新情報・1103/1209環境考察 (JP/EN/CH/KR/ES)",
    template: "%s | DUEL CHRONICLE",
  },
  description:
    "遊戯王OCG・マスターデュエル最新情報を日・英・中・韓・西の5言語でわかりやすく発信。1103環境・1209環境の実戦優勝〜ベスト4デッキレシピや考察も完全網羅。",
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const adsenseId = MONETIZE_CONFIG.adsenseClientId;
  const orgJsonLd = buildOrganizationJsonLd();

  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('dc-theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-ink transition-colors">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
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
