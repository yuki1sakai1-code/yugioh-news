import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DUEL CHRONICLE | Redirecting...",
  robots: { index: false, follow: true },
};

export default function RootRedirectPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-center text-white">
      <meta httpEquiv="refresh" content="0;url=/jp/" />
      <p className="text-sm text-slate-300">Redirecting to DUEL CHRONICLE...</p>
      <a
        href="/jp/"
        className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-500"
      >
        日本語トップへ移動 / Go to JP Home
      </a>
    </div>
  );
}
