"use client";

import { motion } from "framer-motion";
import { Landmark, TrendingUp, Clock, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

const portfolio = {
  totalMV: 35200,
  totalNominal: 34000,
  avgYield: 6.85,
  avgDuration: 4.2,
  avgModDuration: 3.98,
  totalDV01: 14.2,
  breakdown: [
    { classification: "HTM", nominal: 15000, mv: 15200, yield: 6.95, weight: 43.2 },
    { classification: "AFS", nominal: 12000, mv: 12300, yield: 6.80, weight: 34.9 },
    { classification: "FVTPL", nominal: 7000, mv: 7700, yield: 6.65, weight: 21.9 },
  ],
  topHoldings: [
    { series: "FR0096", maturity: "2033", coupon: 6.375, mv: 5200, yield: 6.82 },
    { series: "FR0100", maturity: "2034", coupon: 6.625, mv: 4800, yield: 6.90 },
    { series: "FR0098", maturity: "2030", coupon: 7.125, mv: 4100, yield: 6.75 },
    { series: "PBS038", maturity: "2036", coupon: 6.875, mv: 3600, yield: 7.05 },
  ],
};

export function BondPortfolioSummary() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="glass-card p-6"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-500/5 flex items-center justify-center">
          <Landmark className="w-5 h-5 text-purple-400" />
        </div>
        <div>
          <h2 className="card-title">Bond Portfolio</h2>
          <p className="text-xs text-white/30">HTM | AFS | FVTPL</p>
        </div>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {[
          { label: "Total Market Value", value: `Rp ${(portfolio.totalMV / 1000).toFixed(1)}T`, icon: TrendingUp },
          { label: "Average Yield", value: `${portfolio.avgYield}%`, icon: TrendingUp },
          { label: "Duration", value: `${portfolio.avgDuration}yr`, icon: Clock },
          { label: "DV01", value: `Rp ${portfolio.totalDV01}B`, icon: Shield },
        ].map((item) => (
          <div key={item.label} className="p-3 rounded-xl bg-white/[0.03]">
            <div className="text-[10px] text-white/30 uppercase tracking-wider mb-1">{item.label}</div>
            <div className="text-lg font-bold font-manrope text-white">{item.value}</div>
          </div>
        ))}
      </div>

      {/* Classification Breakdown */}
      <h3 className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-3">Classification</h3>
      <div className="space-y-2 mb-5">
        {portfolio.breakdown.map((item) => (
          <div key={item.classification} className="flex items-center gap-3">
            <span className="text-xs text-white/40 w-14">{item.classification}</span>
            <div className="flex-1 h-5 bg-white/[0.03] rounded-md overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-md",
                  item.classification === "HTM" ? "bg-purple-500/40" :
                  item.classification === "AFS" ? "bg-blue-500/40" : "bg-emerald-500/40"
                )}
                style={{ width: `${item.weight}%` }}
              />
            </div>
            <span className="text-xs text-white/30 w-10 text-right">{item.weight}%</span>
          </div>
        ))}
      </div>

      {/* Top Holdings */}
      <h3 className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-3">Top Holdings</h3>
      <div className="space-y-1.5">
        {portfolio.topHoldings.map((h) => (
          <div key={h.series} className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] text-xs">
            <div>
              <span className="text-white font-semibold">{h.series}</span>
              <span className="text-white/30 ml-2">Mat. {h.maturity}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-white/40 font-mono">{h.coupon}%</span>
              <span className="text-white font-mono font-semibold">Rp {h.mv}B</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
