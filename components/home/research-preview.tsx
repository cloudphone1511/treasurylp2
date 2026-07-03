"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, FileText, Download, Clock, TrendingUp, BarChart3, Globe } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

const researchItems = [
  {
    icon: FileText,
    title: "Morning Brief",
    description: "Daily market overview with overnight developments, key levels, and trading strategy for the day ahead.",
    time: "Daily, 7:00 AM WIB",
    color: "from-gold-500/20 to-gold-500/5",
    iconColor: "text-gold-500",
  },
  {
    icon: TrendingUp,
    title: "FX Outlook",
    description: "Comprehensive FX analysis covering USD/IDR, major pairs, and regional currencies with technical and fundamental views.",
    time: "Weekly",
    color: "from-blue-500/20 to-blue-500/5",
    iconColor: "text-blue-400",
  },
  {
    icon: BarChart3,
    title: "Bond Outlook",
    description: "Fixed income market analysis with yield curve dynamics, auction previews, and portfolio strategy recommendations.",
    time: "Weekly",
    color: "from-purple-500/20 to-purple-500/5",
    iconColor: "text-purple-400",
  },
  {
    icon: Globe,
    title: "Macro Research",
    description: "In-depth macroeconomic analysis covering Indonesia and global economies with policy implications for treasury.",
    time: "Monthly",
    color: "from-emerald-500/20 to-emerald-500/5",
    iconColor: "text-emerald-400",
  },
];

export function ResearchPreview() {
  return (
    <section className="py-20 md:py-28 relative bg-navy-900/30">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="relative max-w-[1440px] mx-auto px-6">
        <SectionHeader
          title="Research Center"
          subtitle="Expert market analysis and strategic insights from our treasury research team"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {researchItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card p-6 group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5`}>
                <item.icon className={`w-6 h-6 ${item.iconColor}`} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-white/45 leading-relaxed mb-4">{item.description}</p>
              <div className="flex items-center gap-2 text-xs text-white/30 mb-4">
                <Clock className="w-3.5 h-3.5" />
                {item.time}
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-gold-500 font-medium flex items-center gap-1 cursor-pointer hover:text-gold-400">
                  <FileText className="w-3.5 h-3.5" />
                  Read
                </span>
                <span className="text-xs text-white/40 font-medium flex items-center gap-1 cursor-pointer hover:text-white/60">
                  <Download className="w-3.5 h-3.5" />
                  Download
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link
            href="/research"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all"
          >
            Access Research Center
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
