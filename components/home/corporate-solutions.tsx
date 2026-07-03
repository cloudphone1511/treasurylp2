"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Shield, Zap, BarChart3, HeadphonesIcon, Lock, RefreshCw } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

const solutions = [
  {
    icon: Shield,
    title: "FX Hedging Solutions",
    description: "Protect your business from currency volatility with tailored forward, swap, and option structures for import/export operations.",
  },
  {
    icon: Zap,
    title: "Real-Time FX Rates",
    description: "Access competitive, executable FX rates through our electronic trading platform with straight-through processing.",
  },
  {
    icon: BarChart3,
    title: "Treasury Advisory",
    description: "Strategic advisory on liquidity management, investment optimization, and regulatory compliance for corporate treasuries.",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Relationship Management",
    description: "Personalized service from experienced relationship managers who understand your business and industry dynamics.",
  },
  {
    icon: Lock,
    title: "Secure Transaction Processing",
    description: "Bank-grade security with multi-factor authentication, encryption, and comprehensive audit trails for all transactions.",
  },
  {
    icon: RefreshCw,
    title: "Integrated Cash Management",
    description: "End-to-end cash management solutions including collections, payments, and liquidity optimization across accounts.",
  },
];

export function CorporateSolutions() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-6">
        <SectionHeader
          title="Corporate Solutions"
          subtitle="Enterprise-grade treasury solutions designed for corporate, institutional, and government clients"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {solutions.map((solution, i) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass-card p-6 group"
            >
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-4">
                <solution.icon className="w-5 h-5 text-gold-500" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{solution.title}</h3>
              <p className="text-sm text-white/45 leading-relaxed">{solution.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="mt-12 glass-heavy rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Ready to optimize your treasury operations?</h3>
            <p className="text-sm text-white/45 max-w-lg">
              Connect with our corporate treasury team to discuss tailored solutions for your organization.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-gold text-navy-950 font-semibold text-sm shadow-gold hover:shadow-gold-lg transition-all shrink-0"
          >
            Contact Our Team
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
