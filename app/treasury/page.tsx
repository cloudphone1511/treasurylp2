import { PageHeader } from "@/components/ui/page-header";
import { TreasuryKPICards } from "@/components/treasury/treasury-kpi-cards";
import { LiquiditySummary } from "@/components/treasury/liquidity-summary";
import { FXPositionSummary } from "@/components/treasury/fx-position-summary";
import { BondPortfolioSummary } from "@/components/treasury/bond-portfolio-summary";
import { TreasuryIncomeChart } from "@/components/treasury/treasury-income-chart";

export const metadata = {
  title: "Treasury Dashboard",
  description: "Comprehensive treasury management dashboard with liquidity, FX, bonds, and income analytics.",
};

export default function TreasuryPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <PageHeader
          title="Treasury Dashboard"
          description="Integrated treasury management with real-time liquidity, FX position, bond portfolio, and income analytics."
        />
        <TreasuryKPICards />
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <LiquiditySummary />
          <FXPositionSummary />
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <BondPortfolioSummary />
          <TreasuryIncomeChart />
        </div>
      </div>
    </div>
  );
}
