import { PageHeader } from "@/components/ui/page-header";
import { MotionDiv } from "@/components/ui/motion";
import { newsArticles } from "@/lib/data";
import { formatTimeAgo } from "@/lib/utils";
import { ExternalLink, Clock, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = ["All", "Central Bank", "FX", "Bond", "Equity", "Commodity"];
const categoryColors: Record<string, string> = {
  "Central Bank": "text-amber-400 bg-amber-500/10",
  FX: "text-blue-400 bg-blue-500/10",
  Bond: "text-purple-400 bg-purple-500/10",
  Equity: "text-emerald-400 bg-emerald-500/10",
  Commodity: "text-orange-400 bg-orange-500/10",
};

export const metadata = {
  title: "Market News",
  description: "Curated financial market news from Indonesia and global sources, aggregated for treasury professionals.",
};

export default function NewsPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <PageHeader
          title="Market News"
          description="Curated financial market news from leading sources. Stay informed on developments affecting Indonesia and global markets."
        />

        {/* Category Filter */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all",
                cat === "All" ? "bg-white/10 text-white" : "text-white/40 hover:text-white/70 hover:bg-white/5"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Article */}
        {newsArticles.length > 0 && (
          <MotionDiv className="glass-card p-0 mb-8 overflow-hidden group cursor-pointer">
            <div className="p-8 md:p-10">
              <div className="flex items-center gap-3 mb-4">
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-semibold",
                  categoryColors[newsArticles[0].category]
                )}>
                  {newsArticles[0].category}
                </span>
                <span className="text-xs text-white/30">{newsArticles[0].source}</span>
                <span className="flex items-center gap-1 text-xs text-white/25">
                  <Clock className="w-3 h-3" />
                  {formatTimeAgo(newsArticles[0].publishedAt)}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-gold-500 transition-colors">
                {newsArticles[0].title}
              </h2>
              <p className="text-white/50 leading-relaxed mb-4">{newsArticles[0].summary}</p>
              <div className="flex items-center gap-2 text-sm text-gold-500 font-medium">
                Read Full Article
                <ExternalLink className="w-4 h-4" />
              </div>
            </div>
          </MotionDiv>
        )}

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {newsArticles.slice(1).map((article, i) => (
            <MotionDiv key={article.id} delay={i * 0.08} className="glass-card p-6 group cursor-pointer">
              <div className="flex items-center gap-2 mb-3">
                <span className={cn(
                  "px-2 py-0.5 rounded-full text-[10px] font-semibold",
                  categoryColors[article.category]
                )}>
                  {article.category}
                </span>
                <span className="text-[10px] text-white/25">{article.source}</span>
              </div>
              <h3 className="text-base font-semibold text-white mb-2 group-hover:text-gold-500 transition-colors leading-snug">
                {article.title}
              </h3>
              <p className="text-sm text-white/45 leading-relaxed mb-4 line-clamp-2">
                {article.summary}
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <span className="flex items-center gap-1 text-xs text-white/25">
                  <Clock className="w-3 h-3" />
                  {formatTimeAgo(article.publishedAt)}
                </span>
                <span className="text-xs text-white/25">{article.readingTime} min read</span>
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </div>
  );
}
