import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WHO HOLDS THEIR NERVE? | Rajasthan Royals SupeRR Selector S2",
  description:
    "Pressure is measurable; pressure-specific skill is faint; here is who still stands out once you correct for luck, context and small samples. Built for Rajasthan Royals scouting and the SupeRR Selector Season 2 jury.",
  keywords: [
    "Rajasthan Royals",
    "SupeRR Selector",
    "Pressure Index",
    "IPL 2027",
    "Cricket Analytics",
    "Empirical Bayes",
    "Win Probability",
  ],
  authors: [{ name: "Elite Analytics Team (SupeRR Selector S2)" }],
  openGraph: {
    title: "WHO HOLDS THEIR NERVE? | Rajasthan Royals SupeRR Selector S2",
    description:
      "Pressure is measurable; pressure-specific skill is faint; here is who still stands out once you correct for luck, context and small samples.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#EA1B86",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Inter+Tight:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F8FAFD] text-slate-800 selection:bg-[#EA1B86] selection:text-white">
        {children}
      </body>
    </html>
  );
}
