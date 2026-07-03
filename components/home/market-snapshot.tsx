"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, DollarSign, TrendingUp, Coins, Building2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { StatCard } from "@/components/ui/stat-card";
import { marketData } from "@/lib/data";

const featuredSymbols = ["USDIDR", "BI_RATE", "ID10Y", "XAU", "IHSG", "SPX"];

export function MarketSnapshot() {
  const featured = marketData.filter((d) => featuredSymbols.includes(d.symbol));

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <SectionHeader
            title="Market Snapshot"
            subtitle="Real-time overview of key market indicators"
            align="left"
            className="mb-0"
          />
          <Link
            href="/market-insight"
            className="hidden md:flex items-center gap-2 text-sm text-gold-500 font-medium hover:text-gold-400 transition-colors shrink-0"
          >
            View Full Dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {featured.map((item, i) => (
            <StatCard
              key={item.symbol}
              label={item.name}
              value={item.currency === "%" ? `${item.value}%` : item.currency === "USD" ? `$${item.value.toLocaleString()}` : item.value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              change={item.changePercent}
              changeLabel={`${item.change > 0 ? "+" : ""}${item.changePercent}%`}
              sparkline={item.sparklineData}
              delay={i * 0.08}
            />
          ))}
        </div>

        <div className="flex justify-center mt-8 md:hidden">
          <Link
            href="/market-insight"
            className="inline-flex items-center gap-2 text-sm text-gold-500 font-medium"
          >
            View Full Dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
