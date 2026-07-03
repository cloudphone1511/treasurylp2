"use client";

import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface TickerItem {
  symbol: string;
  value: number;
  change: number;
  changePercent: number;
}

const tickerData: TickerItem[] = [
  { symbol: "USD/IDR", value: 16450, change: -25, changePercent: -0.15 },
  { symbol: "EUR/IDR", value: 17680, change: 45, changePercent: 0.26 },
  { symbol: "JPY/IDR", value: 108.50, change: -0.3, changePercent: -0.28 },
  { symbol: "SGD/IDR", value: 12200, change: 15, changePercent: 0.12 },
  { symbol: "BI Rate", value: 5.75, change: 0, changePercent: 0 },
  { symbol: "Fed Rate", value: 4.50, change: 0, changePercent: 0 },
  { symbol: "ID 10Y", value: 6.82, change: -0.03, changePercent: -0.44 },
  { symbol: "UST 10Y", value: 4.35, change: 0.02, changePercent: 0.46 },
  { symbol: "Gold", value: 2850.5, change: 12.3, changePercent: 0.43 },
  { symbol: "Oil WTI", value: 72.40, change: -0.85, changePercent: -1.16 },
  { symbol: "Bitcoin", value: 98750, change: 1250, changePercent: 1.28 },
  { symbol: "IHSG", value: 7350, change: 42, changePercent: 0.57 },
  { symbol: "S&P 500", value: 6180, change: 18, changePercent: 0.29 },
  { symbol: "Nasdaq", value: 22150, change: 95, changePercent: 0.43 },
  { symbol: "Dow Jones", value: 44200, change: -85, changePercent: -0.19 },
  { symbol: "USD/IDR", value: 16450, change: -25, changePercent: -0.15 },
  { symbol: "EUR/IDR", value: 17680, change: 45, changePercent: 0.26 },
  { symbol: "JPY/IDR", value: 108.50, change: -0.3, changePercent: -0.28 },
  { symbol: "SGD/IDR", value: 12200, change: 15, changePercent: 0.12 },
  { symbol: "BI Rate", value: 5.75, change: 0, changePercent: 0 },
  { symbol: "Fed Rate", value: 4.50, change: 0, changePercent: 0 },
  { symbol: "ID 10Y", value: 6.82, change: -0.03, changePercent: -0.44 },
  { symbol: "UST 10Y", value: 4.35, change: 0.02, changePercent: 0.46 },
  { symbol: "Gold", value: 2850.5, change: 12.3, changePercent: 0.43 },
  { symbol: "Oil WTI", value: 72.40, change: -0.85, changePercent: -1.16 },
  { symbol: "Bitcoin", value: 98750, change: 1250, changePercent: 1.28 },
  { symbol: "IHSG", value: 7350, change: 42, changePercent: 0.57 },
  { symbol: "S&P 500", value: 6180, change: 18, changePercent: 0.29 },
  { symbol: "Nasdaq", value: 22150, change: 95, changePercent: 0.43 },
  { symbol: "Dow Jones", value: 44200, change: -85, changePercent: -0.19 },
];

function formatValue(symbol: string, value: number): string {
  if (symbol.includes("Rate") || symbol.includes("10Y")) return `${value}%`;
  if (symbol === "Gold") return `$${value.toLocaleString()}`;
  if (symbol === "Bitcoin") return `$${value.toLocaleString()}`;
  if (symbol.includes("IHSG") || symbol.includes("S&P") || symbol.includes("Nasdaq") || symbol.includes("Dow"))
    return value.toLocaleString();
  return value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function MarketTicker() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed top-16 left-0 right-0 z-40 bg-navy-900/80 backdrop-blur-md border-b border-white/5 overflow-hidden">
      <div className="animate-ticker flex">
        {tickerData.map((item, i) => (
          <div key={`${item.symbol}-${i}`} className="ticker-item shrink-0">
            <span className="text-white/50 text-xs font-semibold uppercase tracking-wider">
              {item.symbol}
            </span>
            <span className="text-white text-xs font-mono font-medium">
              {formatValue(item.symbol, item.value)}
            </span>
            <span
              className={cn(
                "text-xs font-mono font-medium flex items-center gap-0.5",
                item.change > 0 ? "text-emerald-400" : item.change < 0 ? "text-red-400" : "text-white/40"
              )}
            >
              {item.change > 0 ? (
                <TrendingUp className="w-3 h-3" />
              ) : item.change < 0 ? (
                <TrendingDown className="w-3 h-3" />
              ) : (
                <Minus className="w-3 h-3" />
              )}
              {item.changePercent > 0 ? "+" : ""}
              {item.changePercent.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
