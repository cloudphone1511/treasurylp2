"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { economicIndicators } from "@/lib/data";
import { cn } from "@/lib/utils";

export function EconomicOverview() {
  const indonesiaIndicators = economicIndicators.filter((d) => d.country === "Indonesia").slice(0, 4);

  return (
    <section className="py-20 md:py-28 relative bg-navy-900/30">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="relative max-w-[1440px] mx-auto px-6">
        <SectionHeader
          title="Indonesia Economic Overview"
          subtitle="Key economic indicators shaping Indonesia's growth trajectory and monetary policy outlook"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {indonesiaIndicators.map((indicator, i) => (
            <motion.div
              key={indicator.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card p-6"
            >
              <div className="stat-label mb-3">{indicator.name}</div>
              <div className="flex items-end gap-3 mb-3">
                <span className="text-3xl font-bold font-manrope text-white">
                  {indicator.value}
                </span>
                <span className="text-sm text-white/40 mb-1">{indicator.unit}</span>
              </div>
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold",
                    indicator.trend === "up"
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : indicator.trend === "down"
                      ? "bg-red-500/10 text-red-400 border border-red-500/20"
                      : "bg-white/5 text-white/40 border border-white/10"
                  )}
                >
                  <span
                    className={cn(
                      "text-lg leading-none",
                      indicator.trend === "up" ? "text-emerald-400" : "text-red-400"
                    )}
                  >
                    {indicator.trend === "up" ? "↑" : indicator.trend === "down" ? "↓" : "→"}
                  </span>
                  Previous: {indicator.previousValue}
                </div>
              </div>
              <div className="mt-3 text-xs text-white/25">
                {indicator.frequency} &bull; Updated {indicator.lastUpdated}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link
            href="/economic-data"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all"
          >
            View Full Economic Dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
