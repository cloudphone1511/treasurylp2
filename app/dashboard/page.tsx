import { PageHeader } from "@/components/ui/page-header";
import { TreasuryKPICards } from "@/components/treasury/treasury-kpi-cards";
import { MotionDiv } from "@/components/ui/motion";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Shield, AlertTriangle, Target } from "lucide-react";

const summaryData = {
  totalAssets: 85200,
  treasuryIncome: 1850,
  fxIncome: 450,
  liquidityBuffer: 28500,
  lcr: 145.2,
  nsfr: 118.5,
  nopUtilization: 15.8,
  bondReturn: 6.85,
};

const riskIndicators = [
  { label: "Market Risk VaR", value: "Rp 42.5B", limit: "Rp 75B", status: "normal" },
  { label: "Credit Risk Exposure", value: "Rp 28.3T", limit: "Rp 35T", status: "normal" },
  { label: "FX NOP", value: "15.8%", limit: "20%", status: "normal" },
  { label: "Interest Rate Risk", value: "2.45%", limit: "5%", status: "normal" },
  { label: "Liquidity Gap 1M", value: "-Rp 3.5T", limit: "-Rp 10T", status: "warning" },
  { label: "Concentration Risk", value: "18.5%", limit: "25%", status: "normal" },
];

export const metadata = {
  title: "Executive Dashboard",
  description: "Board of Directors executive dashboard with KPI monitoring, risk indicators, and financial highlights.",
};

export default function DashboardPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <PageHeader
          title="Executive Dashboard"
          description="Board of Directors executive overview with key performance indicators, risk monitoring, and financial highlights."
        />

        <TreasuryKPICards />

        {/* Financial Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Assets Managed", value: `Rp ${(summaryData.totalAssets / 1000).toFixed(1)}T`, change: 8.5 },
            { label: "Treasury Income YTD", value: `Rp ${summaryData.treasuryIncome}B`, change: 12.5 },
            { label: "FX Trading Income", value: `Rp ${summaryData.fxIncome}B`, change: 18.2 },
            { label: "Portfolio Return", value: `${summaryData.bondReturn}%`, change: 2.2 },
          ].map((item, i) => (
            <MotionDiv key={item.label} delay={i * 0.08} className="glass-card p-5">
              <div className="text-[10px] text-white/30 uppercase tracking-wider mb-2">{item.label}</div>
              <div className="text-xl font-bold font-manrope text-white mb-1">{item.value}</div>
              <div className={cn("text-xs font-medium", item.change > 0 ? "text-emerald-400" : "text-red-400")}>
                {item.change > 0 ? "+" : ""}{item.change}% YoY
              </div>
            </MotionDiv>
          ))}
        </div>

        {/* Risk Dashboard */}
        <MotionDiv className="glass-card p-6 mb-8" delay={0.2}>
          <div className="flex items-center gap-3 mb-5">
            <Shield className="w-5 h-5 text-gold-500" />
            <h2 className="card-title">Risk Dashboard</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {riskIndicators.map((risk) => (
              <div key={risk.label} className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/70">{risk.label}</span>
                  {risk.status === "warning" && <AlertTriangle className="w-4 h-4 text-gold-500" />}
                </div>
                <div className="text-lg font-bold font-mono text-white mb-2">{risk.value}</div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-white/25">Limit: {risk.limit}</span>
                  <span className={cn(
                    "text-[10px] font-semibold px-2 py-0.5 rounded",
                    risk.status === "normal" ? "bg-emerald-500/10 text-emerald-400" : "bg-gold-500/10 text-gold-500"
                  )}>
                    {risk.status === "normal" ? "Within Limit" : "Monitor"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </MotionDiv>

        {/* Strategic Recommendations */}
        <MotionDiv className="glass-card p-6" delay={0.3}>
          <div className="flex items-center gap-3 mb-5">
            <Target className="w-5 h-5 text-gold-500" />
            <h2 className="card-title">Strategic Recommendations</h2>
          </div>
          <div className="space-y-4">
            {[
              { title: "Extend Bond Duration", description: "Current yield levels present attractive entry point for 5-10Y government bonds as Fed rate cuts approach.", priority: "High" },
              { title: "Optimize Liquidity Buffer", description: "Maintain LCR above 140% while reallocating excess liquidity to higher-yielding money market instruments.", priority: "Medium" },
              { title: "FX Hedging Strategy", description: "Implement layered forward hedging for corporate portfolio to lock in favorable USD/IDR levels below 16,500.", priority: "High" },
              { title: "Digital Treasury Initiative", description: "Accelerate treasury digitization roadmap including e-FX platform and automated reporting dashboard.", priority: "Medium" },
            ].map((rec, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03]">
                <div className={cn(
                  "px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider shrink-0",
                  rec.priority === "High" ? "bg-red-500/10 text-red-400" : "bg-gold-500/10 text-gold-500"
                )}>
                  {rec.priority}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white mb-1">{rec.title}</h3>
                  <p className="text-sm text-white/45 leading-relaxed">{rec.description}</p>
                </div>
              </div>
            ))}
          </div>
        </MotionDiv>
      </div>
    </div>
  );
}
