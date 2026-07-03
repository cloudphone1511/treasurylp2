"use client";

import { motion } from "framer-motion";
import { ArrowUpDown, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

const fxPositions = [
  { currency: "USD", long: 450, short: 380, net: 70, pl: 2.5 },
  { currency: "EUR", long: 120, short: 95, net: 25, pl: -1.2 },
  { currency: "JPY", long: 85, short: 110, net: -25, pl: 0.8 },
  { currency: "SGD", long: 200, short: 175, net: 25, pl: 1.5 },
  { currency: "GBP", long: 60, short: 45, net: 15, pl: -0.5 },
  { currency: "AUD", long: 40, short: 55, net: -15, pl: -0.3 },
  { currency: "CNY", long: 95, short: 80, net: 15, pl: 0.6 },
];

const totalNOP = fxPositions.reduce((sum, p) => sum + Math.abs(p.net), 0);
const totalPL = fxPositions.reduce((sum, p) => sum + p.pl, 0);

export function FXPositionSummary() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className="glass-card p-6"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/5 flex items-center justify-center">
          <ArrowUpDown className="w-5 h-5 text-blue-400" />
        </div>
        <div>
          <h2 className="card-title">FX Position</h2>
          <p className="text-xs text-white/30">Net Open Position & Daily P/L</p>
        </div>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/10">
          <div className="text-[10px] text-white/30 uppercase tracking-wider mb-1">Total NOP</div>
          <div className="text-lg font-bold font-manrope text-white">
            ${totalNOP.toLocaleString()}M
          </div>
        </div>
        <div className={cn(
          "p-3 rounded-xl border",
          totalPL >= 0 ? "bg-emerald-500/5 border-emerald-500/10" : "bg-red-500/5 border-red-500/10"
        )}>
          <div className="text-[10px] text-white/30 uppercase tracking-wider mb-1">Daily P/L</div>
          <div className={cn("text-lg font-bold font-manrope", totalPL >= 0 ? "text-emerald-400" : "text-red-400")}>
            {totalPL >= 0 ? "+" : ""}${totalPL.toFixed(1)}M
          </div>
        </div>
      </div>

      {/* Currency Breakdown */}
      <h3 className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-3">
        Currency Allocation
      </h3>
      <div className="space-y-2">
        {fxPositions.map((pos) => (
          <div key={pos.currency} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
            <span className="text-sm font-semibold text-white w-12">{pos.currency}</span>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <div className="flex-1 h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-blue-500/50"
                    style={{ width: `${(pos.long / (pos.long + pos.short)) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] text-white/30">L</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-red-500/50"
                    style={{ width: `${(pos.short / (pos.long + pos.short)) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] text-white/30">S</span>
              </div>
            </div>
            <div className="text-right">
              <div className={cn("text-sm font-mono font-semibold", pos.net >= 0 ? "text-emerald-400" : "text-red-400")}>
                {pos.net >= 0 ? "+" : ""}{pos.net}M
              </div>
              <div className={cn("text-[10px] font-mono", pos.pl >= 0 ? "text-emerald-400/70" : "text-red-400/70")}>
                P/L {pos.pl >= 0 ? "+" : ""}{pos.pl}M
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
