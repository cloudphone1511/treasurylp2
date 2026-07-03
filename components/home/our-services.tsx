"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, DollarSign, Landmark, TrendingUp, BarChart3, RefreshCw, FileText } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

const services = [
  {
    icon: DollarSign,
    title: "Foreign Exchange",
    description: "Competitive FX rates for corporate and institutional clients. Spot, forward, swap, and option solutions tailored to your hedging needs.",
    href: "/fx",
    color: "from-blue-500/20 to-blue-500/5",
    iconColor: "text-blue-400",
  },
  {
    icon: Landmark,
    title: "Money Market",
    description: "Interbank lending, call money, placement, and borrowing services. Optimize your short-term liquidity with our money market desk.",
    href: "/liquidity",
    color: "from-emerald-500/20 to-emerald-500/5",
    iconColor: "text-emerald-400",
  },
  {
    icon: TrendingUp,
    title: "Bonds & Fixed Income",
    description: "Access government bonds, corporate bonds, and sukuk. HTM, AFS, and FVTPL portfolio management with mark-to-market analytics.",
    href: "/bonds",
    color: "from-purple-500/20 to-purple-500/5",
    iconColor: "text-purple-400",
  },
  {
    icon: BarChart3,
    title: "Market Intelligence",
    description: "Real-time market data, economic analysis, yield curves, and research. Make informed decisions with our comprehensive market insights.",
    href: "/market-insight",
    color: "from-gold-500/20 to-gold-500/5",
    iconColor: "text-gold-500",
  },
  {
    icon: RefreshCw,
    title: "Liquidity Management",
    description: "Strategic asset-liability management, LCR/NSFR monitoring, and liquidity buffer optimization aligned with regulatory requirements.",
    href: "/liquidity",
    color: "from-cyan-500/20 to-cyan-500/5",
    iconColor: "text-cyan-400",
  },
  {
    icon: FileText,
    title: "Research & Advisory",
    description: "Daily market briefs, macro research, FX and bond outlooks, and tailored treasury advisory for corporate and institutional clients.",
    href: "/research",
    color: "from-rose-500/20 to-rose-500/5",
    iconColor: "text-rose-400",
  },
];

export function OurServices() {
  return (
    <section className="py-20 md:py-28 relative bg-navy-900/30">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="relative max-w-[1440px] mx-auto px-6">
        <SectionHeader
          title="Our Services"
          subtitle="Comprehensive treasury solutions designed to meet the evolving needs of corporate, institutional, and government clients."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Link href={service.href} className="block glass-card p-6 group h-full">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5`}>
                  <service.icon className={`w-6 h-6 ${service.iconColor}`} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-gold-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-white/45 leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-gold-500 font-medium group-hover:gap-3 transition-all">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
