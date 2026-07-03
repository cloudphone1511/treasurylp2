"use client";

import { motion } from "framer-motion";
import { PieChart } from "lucide-react";
import { cn } from "@/lib/utils";

const incomeData = {
  total: 1850,
  breakdown: [
    { category: "FX Trading", amount: 450, percentage: 24.3, color: "bg-blue-500" },
    { category: "Bond Trading", amount: 380, percentage: 20.5, color: "bg-purple-500" },
    { category: "Money Market", amount: 320, percentage: 17.3, color: "bg-emerald-500" },
    { category: "Investment Income", amount: 280, percentage: 15.1, color: "bg-gold-500" },
    { category: "Derivatives", amount: 180, percentage: 9.7, color: "bg-cyan-500" },
    { category: "Corporate Sales", amount: 140, percentage: 7.6, color: "bg-rose-500" },
    { category: "Others", amount: 100, percentage: 5.4, color: "bg-white/50" },
  ],
  monthly: [
    { month: "Jan", fx: 65, bond: 55, mm: 45, inv: 40 },
    { month: "Feb", fx: 70, bond: 50, mm: 48, inv: 42 },
    { month: "Mar", fx: 72, bond: 58, mm: 50, inv: 45 },
    { month: "Apr", fx: 68, bond: 52, mm: 47, inv: 43 },
    { month: "May", fx: 75, bond: 60, mm: 52, inv: 48 },
    { month: "Jun", fx: 80, bond: 65, mm: 55, inv: 50 },
    { month: "Jul", fx: 85, bond: 68, mm: 57, inv: 52 },
    { month: "Aug", fx: 82, bond: 62, mm: 54, inv: 49 },
    { month: "Sep", fx: 78, bond: 64, mm: 56, inv: 51 },
    { month: "Oct", fx: 88, bond: 70, mm: 58, inv: 53 },
    { month: "Nov", fx: 85, bond: 72, mm: 55, inv: 54 },
    { month: "Dec", fx: 90, bond: 75, mm: 60, inv: 55 },
  ],
};

const maxMonthly = Math.max(...incomeData.monthly.map((m) => m.fx + m.bond + m.mm + m.inv));
const colors = ["#3b82f6", "#8b5cf6", "#34d399", "#FFC107"];

export function TreasuryIncomeChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
      className="glass-card p-6"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-500/5 flex items-center justify-center">
          <PieChart className="w-5 h-5 text-gold-500" />
        </div>
        <div>
          <h2 className="card-title">Treasury Income</h2>
          <p className="text-xs text-white/30">YTD: Rp {incomeData.total}B &bull; +12.5% YoY</p>
        </div>
      </div>

      {/* Income Breakdown Bars */}
      <div className="space-y-3 mb-6">
        {incomeData.breakdown.map((item) => (
          <div key={item.category} className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-sm ${item.color}`} />
            <span className="text-xs text-white/50 w-32">{item.category}</span>
            <div className="flex-1 h-4 bg-white/[0.03] rounded-md overflow-hidden">
              <div
                className={`h-full rounded-md ${item.color}`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
            <span className="text-xs text-white/60 w-16 text-right">Rp {item.amount}B</span>
            <span className="text-xs text-white/30 w-12 text-right">{item.percentage}%</span>
          </div>
        ))}
      </div>

      {/* Monthly Stacked Chart */}
      <h3 className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-3">
        Monthly Breakdown (IDR Bn)
      </h3>
      <div className="space-y-1">
        {incomeData.monthly.slice(-6).map((m) => {
          const total = m.fx + m.bond + m.mm + m.inv;
          const segments = [
            { value: m.fx, color: colors[0] },
            { value: m.bond, color: colors[1] },
            { value: m.mm, color: colors[2] },
            { value: m.inv, color: colors[3] },
          ];
          let cumulative = 0;
          return (
            <div key={m.month} className="flex items-center gap-2">
              <span className="text-[10px] text-white/30 w-8">{m.month}</span>
              <div className="flex-1 h-4 bg-white/[0.03] rounded-md overflow-hidden flex">
                {segments.map((seg, i) => {
                  const width = (seg.value / maxMonthly) * 100;
                  const start = cumulative;
                  cumulative += width;
                  return (
                    <div
                      key={i}
                      style={{ width: `${width}%`, backgroundColor: seg.color, opacity: 0.7 }}
                    />
                  );
                })}
              </div>
              <span className="text-[10px] text-white/40 w-16 text-right font-mono">
                Rp {total}B
              </span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/5">
        {["FX", "Bond", "MM", "Investment"].map((label, i) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: colors[i] }} />
            <span className="text-[10px] text-white/30">{label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
