import { PageHeader } from "@/components/ui/page-header";
import { MotionDiv } from "@/components/ui/motion";
import { cn } from "@/lib/utils";
import { FileText, FileSpreadsheet, Presentation, Download, Calendar } from "lucide-react";

const downloadCategories = [
  {
    title: "Research Reports",
    icon: FileText,
    items: [
      { name: "Morning Brief - July 2, 2026", type: "PDF", size: "2.4 MB", date: "2026-07-02" },
      { name: "Weekly FX Outlook - July 2026 W1", type: "PDF", size: "4.1 MB", date: "2026-07-01" },
      { name: "Monthly Macro Review - June 2026", type: "PDF", size: "8.2 MB", date: "2026-07-01" },
      { name: "Quarterly Outlook - Q3 2026", type: "PPT", size: "12.5 MB", date: "2026-06-30" },
    ],
  },
  {
    title: "Economic Data",
    icon: FileSpreadsheet,
    items: [
      { name: "Indonesia Economic Indicators - Q2 2026", type: "XLSX", size: "1.8 MB", date: "2026-07-01" },
      { name: "Global Economic Data Pack - June 2026", type: "XLSX", size: "3.2 MB", date: "2026-07-01" },
      { name: "Exchange Rate History - H1 2026", type: "XLSX", size: "5.6 MB", date: "2026-07-01" },
    ],
  },
  {
    title: "Board Pack",
    icon: Presentation,
    items: [
      { name: "Board Treasury Pack - June 2026", type: "PPT", size: "15.8 MB", date: "2026-07-01" },
      { name: "ALCO Presentation - July 2026", type: "PPT", size: "8.4 MB", date: "2026-07-02" },
      { name: "Risk Dashboard Report - Q2 2026", type: "PDF", size: "6.2 MB", date: "2026-06-30" },
    ],
  },
  {
    title: "Yield Curve",
    icon: FileText,
    items: [
      { name: "Indonesia Yield Curve - July 2, 2026", type: "XLSX", size: "0.8 MB", date: "2026-07-02" },
      { name: "Global Yield Comparison - July 2026", type: "PDF", size: "1.5 MB", date: "2026-07-02" },
    ],
  },
];

const typeColors: Record<string, string> = {
  PDF: "text-red-400 bg-red-500/10",
  PPT: "text-orange-400 bg-orange-500/10",
  XLSX: "text-emerald-400 bg-emerald-500/10",
};

export const metadata = {
  title: "Download Center",
  description: "Download research reports, economic data, board packs, and treasury presentations.",
};

export default function DownloadPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <PageHeader
          title="Download Center"
          description="Access and download treasury research reports, economic data, board packs, and market presentations."
        />

        <div className="space-y-8">
          {downloadCategories.map((category, ci) => (
            <MotionDiv key={category.title} delay={ci * 0.1} className="glass-card p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-gold-soft flex items-center justify-center">
                  <category.icon className="w-5 h-5 text-gold-500" />
                </div>
                <h2 className="text-lg font-bold text-white">{category.title}</h2>
              </div>
              <div className="space-y-2">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                        {item.type === "PDF" ? <FileText className="w-5 h-5 text-red-400" /> :
                         item.type === "PPT" ? <Presentation className="w-5 h-5 text-orange-400" /> :
                         <FileSpreadsheet className="w-5 h-5 text-emerald-400" />}
                      </div>
                      <div>
                        <div className="text-sm text-white font-medium group-hover:text-gold-500 transition-colors">
                          {item.name}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className={cn("text-[10px] px-1.5 py-0.5 rounded font-semibold", typeColors[item.type])}>
                            {item.type}
                          </span>
                          <span className="text-[10px] text-white/25">{item.size}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1 text-xs text-white/25">
                        <Calendar className="w-3 h-3" />
                        {item.date}
                      </span>
                      <button className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-white hover:bg-white/10 transition-all">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </div>
  );
}
