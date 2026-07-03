"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, TrendingDown, Minus, DollarSign, Percent, Coins, BarChart3, Gem, Droplets, Bitcoin } from "lucide-react";
import { marketData } from "@/lib/data";
import { cn, formatNumber } from "@/lib/utils";
import { SparklineChart } from "@/components/charts/sparkline-chart";

const tabs = [
  { id: "all", label: "All Markets" },
  { id: "fx", label: "FX" },
  { id: "rate", label: "Rates" },
  { id: "bond", label: "Bonds" },
  { id: "equity", label: "Equities" },
  { id: "commodity", label: "Commodities" },
  { id: "crypto", label: "Crypto" },
];

const formatValue = (item: typeof marketData[0]): string => {
  if (item.currency === "%") return `${item.value}%`;
  if (item.currency === "USD") return `$${item.value.toLocaleString()}`;
  if (item.category === "equity") return item.value.toLocaleString();
  return item.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

export function MarketOverview() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered = activeTab === "all" ? marketData : marketData.filter((d) => d.category === activeTab);

  return (
    <div className="mb-12">
      {/* Category Tabs */}
      <div className="flex items-center gap-1 mb-6 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all",
              activeTab === tab.id
                ? "bg-white/10 text-white"
                : "text-white/40 hover:text-white/70 hover:bg-white/5"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Market Cards Grid */}
      <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              key={item.symbol}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="glass-card p-4 group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold text-white/40 uppercase tracking-wider">
                  {item.symbol}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold",
                    item.changePercent > 0
                      ? "bg-emerald-500/10 text-emerald-400"
                      : item.changePercent < 0
                      ? "bg-red-500/10 text-red-400"
                      : "bg-white/5 text-white/40"
                  )}
                >
                  {item.changePercent > 0 ? <TrendingUp className="w-2.5 h-2.5" /> : item.changePercent < 0 ? <TrendingDown className="w-2.5 h-2.5" /> : <Minus className="w-2.5 h-2.5" />}
                  {item.changePercent > 0 ? "+" : ""}{item.changePercent.toFixed(2)}%
                </span>
              </div>

              <div className="text-lg font-bold font-manrope text-white mb-2">
                {formatValue(item)}
              </div>

              <div className="text-xs text-white/30 mb-1">{item.name}</div>

              <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/5">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-white/25">1W</span>
                  <span className={cn("text-[11px] font-medium", item.weeklyChange > 0 ? "text-emerald-400" : item.weeklyChange < 0 ? "text-red-400" : "text-white/40")}>
                    {item.weeklyChange > 0 ? "+" : ""}{item.weeklyChange}%
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-white/25">1M</span>
                  <span className={cn("text-[11px] font-medium", item.monthlyChange > 0 ? "text-emerald-400" : item.monthlyChange < 0 ? "text-red-400" : "text-white/40")}>
                    {item.monthlyChange > 0 ? "+" : ""}{item.monthlyChange}%
                  </span>
                </div>
                <SparklineChart
                  data={item.sparklineData}
                  width={50}
                  height={24}
                  positive={item.changePercent >= 0}
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
