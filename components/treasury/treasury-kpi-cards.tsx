"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, DollarSign, Shield, BarChart3, PiggyBank } from "lucide-react";
import { cn } from "@/lib/utils";

const kpis = [
  { label: "Treasury Income", value: "Rp 1.85T", change: 6.9, target: "Rp 2.0T", icon: DollarSign, color: "gold" },
  { label: "FX Trading Income", value: "Rp 245.8B", change: 8.1, target: "Rp 260B", icon: TrendingUp, color: "blue" },
  { label: "Bond Portfolio Return", value: "6.85%", change: 2.2, target: "7.0%", icon: BarChart3, color: "purple" },
  { label: "LCR", value: "145.2%", change: 2.5, target: "140%", icon: Shield, color: "emerald" },
  { label: "NSFR", value: "118.5%", change: -1.0, target: "120%", icon: PiggyBank, color: "cyan" },
  { label: "AL/NCD Ratio", value: "82.5%", change: -2.9, target: "85%", icon: BarChart3, color: "orange" },
  { label: "NOP Utilization", value: "15.8%", change: -11.7, target: "20%", icon: Shield, color: "rose" },
  { label: "Liquidity Buffer", value: "Rp 28.5T", change: 5.6, target: "Rp 30T", icon: PiggyBank, color: "teal" },
];

const colorMap: Record<string, string> = {
  gold: "from-gold-500/20 to-gold-500/5 border-gold-500/20",
  blue: "from-blue-500/20 to-blue-500/5 border-blue-500/20",
  purple: "from-purple-500/20 to-purple-500/5 border-purple-500/20",
  emerald: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/20",
  cyan: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/20",
  orange: "from-orange-500/20 to-orange-500/5 border-orange-500/20",
  rose: "from-rose-500/20 to-rose-500/5 border-rose-500/20",
  teal: "from-teal-500/20 to-teal-500/5 border-teal-500/20",
};

export function TreasuryKPICards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {kpis.map((kpi, i) => (
        <motion.div
          key={kpi.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
          className={cn("glass-card p-5 group", "bg-gradient-to-br", colorMap[kpi.color])}
        >
          <div className="flex items-center justify-between mb-3">
            <kpi.icon className="w-4 h-4 text-white/50" />
            <div className={cn(
              "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold",
              kpi.change > 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
            )}>
              {kpi.change > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {kpi.change > 0 ? "+" : ""}{kpi.change}%
            </div>
          </div>
          <div className="text-xl font-bold font-manrope text-white mb-2">{kpi.value}</div>
          <div className="text-xs text-white/40">{kpi.label}</div>
          <div className="mt-3 pt-3 border-t border-white/5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-white/25">Target: {kpi.target}</span>
              <div className="flex-1 mx-3 h-1 bg-white/5 rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    kpi.change > 0 ? "bg-emerald-500/50" : "bg-red-500/50"
                  )}
                  style={{ width: `${Math.min(Math.abs(kpi.change) * 8, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
