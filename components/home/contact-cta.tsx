"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

export function ContactCTA() {
  return (
    <section className="py-20 md:py-28 relative bg-navy-900/30">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="relative max-w-[1440px] mx-auto px-6">
        <SectionHeader
          title="Get in Touch"
          subtitle="Our dedicated treasury team is ready to assist you with all your financial market needs"
        />

        <div className="grid md:grid-cols-3 gap-5 mt-12 max-w-4xl mx-auto">
          {[
            {
              icon: Mail,
              title: "Email",
              value: "treasury@banksumut.co.id",
              description: "For general inquiries and information",
            },
            {
              icon: Phone,
              title: "Phone",
              value: "+62 61 452 6700",
              description: "Monday - Friday, 8:00 AM - 5:00 PM WIB",
            },
            {
              icon: MapPin,
              title: "Visit Us",
              value: "Jl. Imam Bonjol No.18",
              description: "Medan, Sumatera Utara 20152",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card p-6 text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-gold-soft flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-6 h-6 text-gold-500" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-white/70 font-medium mb-1">{item.value}</p>
              <p className="text-xs text-white/40">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="flex justify-center mt-10"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-gold text-navy-950 font-semibold text-sm shadow-gold hover:shadow-gold-lg transition-all"
          >
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
