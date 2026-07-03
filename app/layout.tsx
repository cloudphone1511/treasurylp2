import type { Metadata } from "next";
import { Providers } from "@/components/shared/providers";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import { MarketTicker } from "@/components/layout/market-ticker";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Bank Sumut Treasury Portal | Integrated Treasury, Market Intelligence & Liquidity Management",
    template: "%s | Bank Sumut Treasury",
  },
  description:
    "Treasury Division Bank Sumut provides integrated treasury services, market intelligence, liquidity management, foreign exchange, investment products, and financial advisory.",
  keywords: [
    "Bank Sumut", "Treasury", "Market Intelligence", "Liquidity Management",
    "Foreign Exchange", "Bonds", "Money Market", "Indonesia Treasury",
    "FX Trading", "Investment Products", "Financial Advisory",
  ],
  authors: [{ name: "Bank Sumut Treasury Division" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Bank Sumut Treasury Portal",
    title: "Bank Sumut Treasury Portal",
    description: "Integrated Treasury, Market Intelligence & Liquidity Management",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-navy-950 text-white font-inter antialiased">
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Navigation />
            <MarketTicker />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
