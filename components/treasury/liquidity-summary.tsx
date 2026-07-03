"use client";

import { motion } from "framer-motion";
import { DollarSign, TrendingUp, PiggyBank } from "lucide-react";
import { cn } from "@/lib/utils";

const liquidityData = {
  cashPosition: { value: 15420, unit: "IDR Bn", change: 2.3 },
  liquidityBuffer: { value: 28500, unit: "IDR Bn", change: 5.6 },
  alNcd: { value: 82.5, unit: "%", change: -2.9 },
  alDpk: { value: 68.3, unit: "%", change: -1.5 },
  lcr: { value: 145.2, unit: "%", change: 3.5 },
  nsfr: { value: 118.5, unit: "%", change: -1.0 },
  maturityGap: [
    { period: "O/N", amount: 2500 },
    { period: "1W", amount: -1200 },
    { period: "1M", amount: -3500 },
    { period: "3M", amount: 4200 },
    { period: "6M", amount: -2800 },
    { period: "1Y", amount: 5100 },
    { period: ">1Y", amount: -8500 },
  ],
};

export function LiquiditySummary() {
  const maxAbsGap = Math.max(...liquidityData.maturityGap.map((g) => Math.abs(g.amount)));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="glass-card p-6"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 flex items-center justify-center">
          <DollarSign className="w-5 h-5 text-cyan-400" />
        </div>
        <div>
          <h2 className="card-title">Liquidity Position</h2>
          <p className="text-xs text-white/30">Cash Position & Liquidity Ratios</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {[
          { label: "Cash Position", value: "Rp 15.42T", change: "+2.3%", up: true },
          { label: "Liquidity Buffer", value: "Rp 28.50T", change: "+5.6%", up: true },
          { label: "LCR", value: "145.2%", change: "+3.5%", up: true },
          { label: "NSFR", value: "118.5%", change: "-1.0%", up: false },
        ].map((item) => (
          <div key={item.label} className="p-3 rounded-xl bg-white/[0.03]">
            <div className="text-[10px] text-white/30 uppercase tracking-wider mb-1">{item.label}</div>
            <div className="text-lg font-bold font-manrope text-white mb-1">{item.value}</div>
            <span className={cn("text-xs font-medium", item.up ? "text-emerald-400" : "text-red-400")}>
              {item.change}
            </span>
          </div>
        ))}
      </div>

      {/* Maturity Ladder */}
      <h3 className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-3">Maturity Ladder</h3>
      <div className="space-y-2">
        {liquidityData.maturityGap.map((gap) => (
          <div key={gap.period} className="flex items-center gap-3">
            <span className="text-xs text-white/40 w-10">{gap.period}</span>
            <div className="flex-1 h-6 bg-white/[0.03] rounded-md overflow-hidden relative">
              <div
                className={cn(
                  "absolute top-0 h-full rounded-md transition-all duration-300",
                  gap.amount >= 0 ? "bg-emerald-500/30 left-1/2" : "bg-red-500/30 right-1/2"
                )}
                style={{
                  width: `${(Math.abs(gap.amount) / maxAbsGap) * 50}%`,
                  ...(gap.amount >= 0 ? {} : {}),
                }}
              />
            </div>
            <span className={cn(
              "text-xs font-mono font-medium w-20 text-right",
              gap.amount >= 0 ? "text-emerald-400" : "text-red-400"
            )}>
              {gap.amount >= 0 ? "+" : ""}{gap.amount.toLocaleString()} Bn
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
