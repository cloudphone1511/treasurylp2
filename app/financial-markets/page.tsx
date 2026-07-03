import { PageHeader } from "@/components/ui/page-header";
import { MarketOverview } from "@/components/market/market-overview";
import { MarketHeatmap } from "@/components/market/market-heatmap";
import { YieldCurveSection } from "@/components/market/yield-curve-section";

export const metadata = {
  title: "Financial Markets",
  description: "Comprehensive financial markets dashboard with FX, bonds, equities, commodities, and crypto data.",
};

export default function FinancialMarketsPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <PageHeader
          title="Financial Markets"
          description="Real-time coverage of global financial markets including FX, bonds, money markets, equities, and commodities."
        />
        <MarketOverview />
        <MarketHeatmap />
        <YieldCurveSection />
      </div>
    </div>
  );
}
