import { PageHeader } from "@/components/ui/page-header";
import { MarketOverview } from "@/components/market/market-overview";
import { MarketHeatmap } from "@/components/market/market-heatmap";
import { YieldCurveSection } from "@/components/market/yield-curve-section";
import { AIAnalysis } from "@/components/market/ai-analysis";

export const metadata = {
  title: "Market Insight",
  description: "Professional market dashboard with real-time FX, bonds, equities, commodities, and crypto data.",
};

export default function MarketInsightPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <PageHeader
          title="Market Insight"
          description="Professional market intelligence dashboard with real-time data, analytics, and AI-powered insights."
        />
        <MarketOverview />
        <MarketHeatmap />
        <YieldCurveSection />
        <AIAnalysis />
      </div>
    </div>
  );
}
