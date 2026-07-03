import { PageHeader } from "@/components/ui/page-header";
import { MotionDiv } from "@/components/ui/motion";
import { economicIndicators, economicCalendar } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Economic Data",
  description: "Indonesia and global economic indicators, central bank rates, and economic calendar.",
};

export default function EconomicDataPage() {
  const indonesia = economicIndicators.filter((d) => d.country === "Indonesia");
  const global = economicIndicators.filter((d) => d.country !== "Indonesia");

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <PageHeader
          title="Economic Data"
          description="Comprehensive economic indicators, central bank rates, and economic calendar for informed decision-making."
        />

        {/* Economic Indicators */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <MotionDiv className="glass-card p-6" delay={0.1}>
            <h2 className="card-title mb-4">Indonesia Indicators</h2>
            <div className="space-y-3">
              {indonesia.map((ind) => (
                <div key={ind.id} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03]">
                  <div>
                    <div className="text-sm text-white font-medium">{ind.name}</div>
                    <div className="text-xs text-white/30">{ind.frequency} &bull; {ind.lastUpdated}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold font-mono text-white">
                      {ind.value} <span className="text-xs text-white/40">{ind.unit}</span>
                    </div>
                    <div className={cn("text-xs", ind.trend === "up" ? "text-emerald-400" : ind.trend === "down" ? "text-red-400" : "text-white/40")}>
                      Prev: {ind.previousValue}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </MotionDiv>

          <MotionDiv className="glass-card p-6" delay={0.15}>
            <h2 className="card-title mb-4">Global Indicators</h2>
            <div className="space-y-3">
              {global.map((ind) => (
                <div key={ind.id} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03]">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-white/40">{ind.country}</span>
                      <span className="text-sm text-white font-medium">{ind.name}</span>
                    </div>
                    <div className="text-xs text-white/30 mt-1">{ind.frequency} &bull; {ind.lastUpdated}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold font-mono text-white">
                      {ind.value} <span className="text-xs text-white/40">{ind.unit}</span>
                    </div>
                    <div className={cn("text-xs", ind.trend === "up" ? "text-emerald-400" : ind.trend === "down" ? "text-red-400" : "text-white/40")}>
                      Prev: {ind.previousValue}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </MotionDiv>
        </div>

        {/* Economic Calendar */}
        <MotionDiv className="glass-card p-6" delay={0.2}>
          <h2 className="card-title mb-4">Economic Calendar</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-white/30 uppercase tracking-wider">
                  <th className="pb-3 pr-4">Date</th>
                  <th className="pb-3 pr-4">Time</th>
                  <th className="pb-3 pr-4">Country</th>
                  <th className="pb-3 pr-4">Event</th>
                  <th className="pb-3 pr-4 text-right">Previous</th>
                  <th className="pb-3 pr-4 text-right">Forecast</th>
                  <th className="pb-3 pr-4 text-right">Importance</th>
                </tr>
              </thead>
              <tbody>
                {economicCalendar
                  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                  .map((event) => (
                    <tr key={event.id} className="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="py-3 pr-4 text-white/70">
                        {new Date(event.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </td>
                      <td className="py-3 pr-4 text-white/40">{event.time}</td>
                      <td className="py-3 pr-4">
                        <span className="text-xs px-2 py-0.5 rounded bg-white/5 text-white/50">{event.country}</span>
                      </td>
                      <td className="py-3 pr-4 text-white font-medium">{event.title}</td>
                      <td className="py-3 pr-4 text-right font-mono text-white/50">
                        {event.previous !== undefined ? event.previous : "—"}
                      </td>
                      <td className="py-3 pr-4 text-right font-mono text-white/70">
                        {event.forecast !== undefined ? event.forecast : "—"}
                      </td>
                      <td className="py-3 pr-4 text-right">
                        <span className={cn(
                          "inline-block w-2 h-2 rounded-full",
                          event.importance === "high" ? "bg-red-500" :
                          event.importance === "medium" ? "bg-gold-500" :
                          "bg-white/30"
                        )} />
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </MotionDiv>
      </div>
    </div>
  );
}
