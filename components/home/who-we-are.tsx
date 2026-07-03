"use client";

import { motion } from "framer-motion";
import { Building2, Shield, TrendingUp, Users, Globe, Award } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

const highlights = [
  { icon: Building2, title: "Established Institution", description: "Trusted regional development bank with deep roots in Sumatera Utara's economic growth since 1961." },
  { icon: Shield, title: "Risk-Managed Treasury", description: "Prudent treasury operations with robust risk management framework aligned with Basel III standards." },
  { icon: TrendingUp, title: "Performance Driven", description: "Consistent track record of delivering value through strategic asset-liability and liquidity management." },
  { icon: Users, title: "Expert Team", description: "Seasoned treasury professionals with deep expertise in FX, fixed income, and money markets." },
  { icon: Globe, title: "Global Connectivity", description: "Strong correspondent banking network and access to global financial markets for optimal execution." },
  { icon: Award, title: "Regulatory Excellence", description: "Full compliance with OJK, Bank Indonesia, and international regulatory standards." },
];

export function WhoWeAre() {
  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-[1440px] mx-auto px-6">
        <SectionHeader
          title="Who We Are"
          subtitle="Bank Sumut Treasury Division is the cornerstone of the bank's financial market operations, combining deep local expertise with global market reach."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card p-6 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-gold-soft flex items-center justify-center mb-5 group-hover:shadow-gold transition-shadow duration-300">
                <item.icon className="w-6 h-6 text-gold-500" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
              <p className="text-sm text-white/45 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
