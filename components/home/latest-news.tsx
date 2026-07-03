"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, ExternalLink } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { newsArticles } from "@/lib/data";
import { formatTimeAgo } from "@/lib/utils";
import { cn } from "@/lib/utils";

const categories = [
  { key: "Central Bank", color: "text-amber-400 bg-amber-500/10" },
  { key: "FX", color: "text-blue-400 bg-blue-500/10" },
  { key: "Bond", color: "text-purple-400 bg-purple-500/10" },
  { key: "Equity", color: "text-emerald-400 bg-emerald-500/10" },
  { key: "Commodity", color: "text-orange-400 bg-orange-500/10" },
];

export function LatestNews() {
  const featured = newsArticles.slice(0, 4);

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <SectionHeader
            title="Latest Market News"
            subtitle="Curated news from Indonesia and global financial markets"
            align="left"
            className="mb-0"
          />
          <Link
            href="/news"
            className="hidden md:flex items-center gap-2 text-sm text-gold-500 font-medium hover:text-gold-400 transition-colors shrink-0"
          >
            All News
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {featured.map((article, i) => {
            const categoryStyle = categories.find((c) => c.key === article.category);
            return (
              <motion.a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass-card p-6 group block"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className={cn("px-2.5 py-1 rounded-full text-xs font-semibold", categoryStyle?.color)}>
                    {article.category}
                  </span>
                  <span className="text-xs text-white/30">{article.source}</span>
                  <span className="flex items-center gap-1 text-xs text-white/25">
                    <Clock className="w-3 h-3" />
                    {formatTimeAgo(article.publishedAt)}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-gold-500 transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-white/45 leading-relaxed mb-3 line-clamp-2">
                  {article.summary}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/25">{article.readingTime} min read</span>
                  <ExternalLink className="w-4 h-4 text-white/20 group-hover:text-gold-500 transition-colors" />
                </div>
              </motion.a>
            );
          })}
        </div>

        <div className="flex justify-center mt-8 md:hidden">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm text-gold-500 font-medium"
          >
            All News
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
