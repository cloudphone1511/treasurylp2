"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  delay?: number;
  padding?: "sm" | "md" | "lg";
}

const paddings = {
  sm: "p-4",
  md: "p-5",
  lg: "p-6 md:p-8",
};

export function GlassCard({ children, className, interactive = false, delay = 0, padding = "md" }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={cn(
        paddings[padding],
        "rounded-2xl border border-white/[0.08] bg-gradient-card backdrop-blur-xl",
        "shadow-glass-sm hover:shadow-glass transition-shadow duration-300",
        interactive && "cursor-pointer hover:bg-white/[0.06] hover:-translate-y-0.5 transition-transform duration-200",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
