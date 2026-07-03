"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({ title, subtitle, align = "center", className }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        "mb-10 md:mb-14",
        align === "center" ? "text-center" : "text-left",
        className
      )}
    >
      <div className={cn("flex items-center gap-3 mb-4", align === "center" && "justify-center")}>
        <div className="h-px w-8 bg-gradient-to-r from-gold-500 to-transparent" />
        <span className="text-xs font-semibold text-gold-500 uppercase tracking-[0.25em]">
          Bank Sumut Treasury
        </span>
        <div className="h-px w-8 bg-gradient-to-l from-gold-500 to-transparent" />
      </div>
      <h2 className="section-title text-white mb-3">{title}</h2>
      {subtitle && <p className="section-subtitle mx-auto">{subtitle}</p>}
    </motion.div>
  );
}
