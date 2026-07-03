"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const heatmapData = [
  { sector: "FX", items: [
    { label: "USD/IDR", change: -0.15 }, { label: "EUR/IDR", change: 0.26 },
    { label: "JPY/IDR", change: -0.28 }, { label: "SGD/IDR", change: 0.12 },
    { label: "GBP/IDR", change: 0.35 }, { label: "AUD/IDR", change: -0.08 },
    { label: "CNY/IDR", change: 0.05 }, { label: "KRW/IDR", change: -0.18 },
  ]},
  { sector: "Bonds", items: [
    { label: "ID 2Y", change: -0.05 }, { label: "ID 5Y", change: -0.08 },
    { label: "ID 10Y", change: -0.12 }, { label: "ID 15Y", change: -0.15 },
    { label: "ID 20Y", change: -0.10 }, { label: "ID 30Y", change: -0.08 },
    { label: "UST 2Y", change: 0.03 }, { label: "UST 10Y", change: 0.05 },
  ]},
  { sector: "Equities", items: [
    { label: "IHSG", change: 0.57 }, { label: "S&P 500", change: 0.29 },
    { label: "Nasdaq", change: 0.43 }, { label: "Dow Jones", change: -0.19 },
    { label: "Nikkei", change: 0.85 }, { label: "Hang Seng", change: -0.45 },
    { label: "STOXX 600", change: 0.22 }, { label: "FTSE 100", change: 0.15 },
  ]},
  { sector: "Commodities", items: [
    { label: "Gold", change: 0.43 }, { label: "Oil WTI", change: -1.16 },
    { label: "Copper", change: 0.28 }, { label: "Nickel", change: -0.65 },
    { label: "Coal", change: 1.20 }, { label: "CPO", change: 0.55 },
    { label: "Silver", change: 0.72 }, { label: "Nat Gas", change: -2.10 },
  ]},
];

function getHeatColor(change: number): string {
  if (change > 1) return "bg-emerald-600/60";
  if (change > 0.5) return "bg-emerald-500/50";
  if (change > 0.25) return "bg-emerald-500/40";
  if (change > 0) return "bg-emerald-500/25";
  if (change > -0.25) return "bg-red-500/25";
  if (change > -0.5) return "bg-red-500/40";
  if (change > -1) return "bg-red-500/50";
  return "bg-red-600/60";
}

export function MarketHeatmap() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card p-6 mb-12"
    >
      <h2 className="card-title mb-5">Market Heatmap</h2>

      <div className="space-y-4">
        {heatmapData.map((sector) => (
          <div key={sector.sector}>
            <h3 className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-2">
              {sector.sector}
            </h3>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
              {sector.items.map((item) => (
                <div
                  key={item.label}
                  className={cn(
                    "relative rounded-lg p-3 text-center transition-all duration-200 hover:scale-105 hover:z-10",
                    getHeatColor(item.change)
                  )}
                >
                  <div className="text-[10px] font-semibold text-white/80 uppercase tracking-wider mb-1">
                    {item.label}
                  </div>
                  <div className={cn(
                    "text-sm font-bold font-mono",
                    item.change >= 0 ? "text-emerald-200" : "text-red-200"
                  )}>
                    {item.change > 0 ? "+" : ""}{item.change.toFixed(2)}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/5">
        <span className="text-[10px] text-white/30 uppercase tracking-wider">Daily Change</span>
        <div className="flex items-center gap-1">
          {["bg-red-600/60", "bg-red-500/25", "bg-emerald-500/25", "bg-emerald-600/60"].map((color, i) => (
            <div key={i} className={cn("w-8 h-3 rounded-sm", color)} />
          ))}
        </div>
        <span className="text-[10px] text-white/20">← Negative</span>
        <span className="text-[10px] text-white/20">Positive →</span>
      </div>
    </motion.div>
  );
}
