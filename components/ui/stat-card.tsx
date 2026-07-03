"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  change?: number;
  changeLabel?: string;
  sparkline?: number[];
  icon?: React.ReactNode;
  variant?: "default" | "positive" | "negative" | "neutral";
  delay?: number;
}

export function StatCard({
  label,
  value,
  change = 0,
  changeLabel,
  sparkline,
  icon,
  variant,
  delay = 0,
}: StatCardProps) {
  const resolvedVariant = variant ?? (change > 0 ? "positive" : change < 0 ? "negative" : "neutral");

  const variantStyles = {
    positive: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    negative: "text-red-400 bg-red-500/10 border-red-500/20",
    neutral: "text-white/40 bg-white/5 border-white/10",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="glass-card p-5 group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon && (
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/40">
              {icon}
            </div>
          )}
          <span className="stat-label">{label}</span>
        </div>
        {change !== 0 && (
          <div className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold", variantStyles[resolvedVariant])}>
            {change > 0 ? <TrendingUp className="w-3 h-3" /> : change < 0 ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
            {change > 0 ? "+" : ""}{change.toFixed(2)}%
          </div>
        )}
      </div>

      <div className="stat-value mb-1 text-white">{value}</div>

      {changeLabel && (
        <div className={cn("text-xs", change > 0 ? "text-emerald-400" : change < 0 ? "text-red-400" : "text-white/40")}>
          {changeLabel}
        </div>
      )}

      {sparkline && sparkline.length > 0 && (
        <div className="mt-3 h-10 flex items-end gap-[2px] opacity-50">
          {sparkline.map((v, i) => {
            const min = Math.min(...sparkline);
            const max = Math.max(...sparkline);
            const height = max === min ? 50 : ((v - min) / (max - min)) * 100;
            return (
              <div
                key={i}
                className={cn(
                  "flex-1 rounded-sm transition-all duration-200",
                  resolvedVariant === "positive" ? "bg-emerald-400" : resolvedVariant === "negative" ? "bg-red-400" : "bg-white/30"
                )}
                style={{ height: `${Math.max(height, 5)}%` }}
              />
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
