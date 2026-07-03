"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8 md:mb-10"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="h-px w-8 bg-gradient-to-r from-gold-500 to-transparent" />
        <span className="text-xs font-semibold text-gold-500 uppercase tracking-[0.25em]">
          Bank Sumut Treasury
        </span>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold font-manrope tracking-tight text-white">
            {title}
          </h1>
          {description && (
            <p className="mt-2 text-white/45 max-w-2xl">{description}</p>
          )}
        </div>
        {children && <div className="flex items-center gap-3">{children}</div>}
      </div>
    </motion.div>
  );
}
