import { PageHeader } from "@/components/ui/page-header";
import { MotionDiv } from "@/components/ui/motion";
import { FileText, Download, Clock, TrendingUp, BarChart3, Globe, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const reports = [
  { icon: FileText, title: "Morning Brief", type: "Daily", description: "Overnight market developments, key levels, and trading strategy for the day ahead.", time: "7:00 AM WIB", color: "gold", downloads: ["PDF"] },
  { icon: TrendingUp, title: "Daily Market Update", type: "Daily", description: "End-of-day market summary with performance review and next-day outlook.", time: "5:00 PM WIB", color: "blue", downloads: ["PDF", "PPT"] },
  { icon: BarChart3, title: "Weekly FX Outlook", type: "Weekly", description: "Comprehensive FX analysis and forecasts for major currency pairs and regional currencies.", time: "Monday", color: "purple", downloads: ["PDF", "PPT", "XLSX"] },
  { icon: BookOpen, title: "Weekly Bond Outlook", type: "Weekly", description: "Fixed income market review, yield curve analysis, and auction strategy.", time: "Monday", color: "emerald", downloads: ["PDF", "XLSX"] },
  { icon: Globe, title: "Monthly Macro Review", type: "Monthly", description: "In-depth macroeconomic analysis covering Indonesia and global economic developments.", time: "Monthly", color: "cyan", downloads: ["PDF", "PPT"] },
  { icon: TrendingUp, title: "Quarterly Outlook", type: "Quarterly", description: "Strategic outlook covering FX, bonds, and liquidity with scenario analysis.", time: "Quarterly", color: "rose", downloads: ["PDF", "PPT", "XLSX"] },
  { icon: FileText, title: "Liquidity Review", type: "Monthly", description: "Detailed liquidity analysis with LCR, NSFR monitoring, and funding strategy.", time: "Monthly", color: "orange", downloads: ["PDF", "XLSX"] },
  { icon: BarChart3, title: "Special Reports", type: "Ad-hoc", description: "Deep-dive analysis on specific topics, policy changes, and market events.", time: "As needed", color: "teal", downloads: ["PDF"] },
];

const colorMap: Record<string, string> = {
  gold: "from-gold-500/20 to-gold-500/5 text-gold-500",
  blue: "from-blue-500/20 to-blue-500/5 text-blue-400",
  purple: "from-purple-500/20 to-purple-500/5 text-purple-400",
  emerald: "from-emerald-500/20 to-emerald-500/5 text-emerald-400",
  cyan: "from-cyan-500/20 to-cyan-500/5 text-cyan-400",
  rose: "from-rose-500/20 to-rose-500/5 text-rose-400",
  orange: "from-orange-500/20 to-orange-500/5 text-orange-400",
  teal: "from-teal-500/20 to-teal-500/5 text-teal-400",
};

export const metadata = {
  title: "Research Center",
  description: "Expert market analysis, daily briefs, FX and bond outlooks, and strategic research from Bank Sumut Treasury.",
};

export default function ResearchPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <PageHeader
          title="Research Center"
          description="Expert market analysis and strategic insights from the Bank Sumut Treasury research team."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reports.map((report, i) => (
            <MotionDiv key={report.title} delay={i * 0.08} className="glass-card p-6 group h-full flex flex-col">
              <div className={cn(
                "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-5",
                colorMap[report.color]
              )}>
                <report.icon className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/40 uppercase tracking-wider">
                  {report.type}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{report.title}</h3>
              <p className="text-sm text-white/45 leading-relaxed mb-4 flex-1">{report.description}</p>
              <div className="flex items-center gap-2 text-xs text-white/30 mb-4">
                <Clock className="w-3.5 h-3.5" />
                {report.time}
              </div>
              <div className="flex items-center gap-2 pt-4 border-t border-white/5">
                {report.downloads.map((fmt) => (
                  <button
                    key={fmt}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-xs font-medium text-white/60 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <Download className="w-3 h-3" />
                    {fmt}
                  </button>
                ))}
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </div>
  );
}
