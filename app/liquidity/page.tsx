import { PageHeader } from "@/components/ui/page-header";
import { LiquiditySummary } from "@/components/treasury/liquidity-summary";
import { MotionDiv } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

const moneyMarketRates = [
  { tenor: "Overnight", rate: 5.50, volume: 12500, change: 0 },
  { tenor: "1 Week", rate: 5.65, volume: 8500, change: 0.05 },
  { tenor: "1 Month", rate: 5.85, volume: 6200, change: -0.02 },
  { tenor: "3 Months", rate: 6.05, volume: 4500, change: 0.03 },
  { tenor: "6 Months", rate: 6.25, volume: 3200, change: -0.05 },
  { tenor: "12 Months", rate: 6.45, volume: 1800, change: 0 },
];

const liquidityRatios = [
  { label: "LCR", value: 145.2, min: 100, status: "healthy" },
  { label: "NSFR", value: 118.5, min: 100, status: "healthy" },
  { label: "AL/NCD", value: 82.5, max: 92, status: "normal" },
  { label: "AL/DPK", value: 68.3, max: 75, status: "normal" },
  { label: "Cash/TA", value: 8.5, min: 5, status: "healthy" },
  { label: "Liquid/TA", value: 22.3, min: 15, status: "healthy" },
];

export const metadata = {
  title: "Liquidity Management",
  description: "Comprehensive liquidity management dashboard with money market rates, LCR, NSFR, and maturity ladder.",
};

export default function LiquidityPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <PageHeader
          title="Liquidity Management"
          description="Strategic asset-liability management, money market operations, and regulatory liquidity monitoring."
        />

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <LiquiditySummary />

          {/* Liquidity Ratios */}
          <MotionDiv className="glass-card p-6" delay={0.1}>
            <h2 className="card-title mb-4">Liquidity Ratios</h2>
            <div className="space-y-4">
              {liquidityRatios.map((ratio) => (
                <div key={ratio.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-white/70">{ratio.label}</span>
                    <span className={cn(
                      "text-sm font-bold font-mono",
                      ratio.status === "healthy" ? "text-emerald-400" : "text-gold-500"
                    )}>
                      {ratio.value}%
                    </span>
                  </div>
                  <div className="h-2 bg-white/[0.05] rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        ratio.status === "healthy" ? "bg-emerald-500/50" : "bg-gold-500/50"
                      )}
                      style={{ width: `${Math.min(ratio.value / 1.5, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </MotionDiv>
        </div>

        {/* Money Market Rates */}
        <MotionDiv className="glass-card p-6" delay={0.2}>
          <h2 className="card-title mb-4">Money Market Rates</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-white/30 uppercase tracking-wider">
                  <th className="pb-3 pr-4">Tenor</th>
                  <th className="pb-3 pr-4 text-right">Rate (%)</th>
                  <th className="pb-3 pr-4 text-right">Volume (IDR Bn)</th>
                  <th className="pb-3 pr-4 text-right">Daily Change</th>
                </tr>
              </thead>
              <tbody>
                {moneyMarketRates.map((rate) => (
                  <tr key={rate.tenor} className="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 pr-4 text-white font-medium">{rate.tenor}</td>
                    <td className="py-3 pr-4 text-right font-mono text-gold-500 font-semibold">{rate.rate}%</td>
                    <td className="py-3 pr-4 text-right font-mono text-white/70">{rate.volume.toLocaleString()}</td>
                    <td className={cn(
                      "py-3 pr-4 text-right font-mono",
                      rate.change > 0 ? "text-emerald-400" : rate.change < 0 ? "text-red-400" : "text-white/50"
                    )}>
                      {rate.change > 0 ? "+" : ""}{rate.change}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </MotionDiv>
      </div>
    </div>
  );
}
