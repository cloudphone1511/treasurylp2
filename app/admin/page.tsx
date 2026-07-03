import { PageHeader } from "@/components/ui/page-header";
import { MotionDiv } from "@/components/ui/motion";
import { FileText, Users, Newspaper, Image, Database, Shield, Activity, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const adminModules = [
  { icon: Newspaper, title: "News Management", description: "Create, edit, and publish market news articles", color: "blue" },
  { icon: FileText, title: "Research Upload", description: "Upload and manage research reports and publications", color: "purple" },
  { icon: Image, title: "Banner Management", description: "Manage homepage banners and promotional content", color: "gold" },
  { icon: Database, title: "Market Data Sources", description: "Configure and manage market data API sources", color: "emerald" },
  { icon: Users, title: "Role Management", description: "Manage user roles and permission settings", color: "cyan" },
  { icon: Users, title: "User Management", description: "Add, edit, and deactivate user accounts", color: "rose" },
  { icon: Shield, title: "Approval Workflow", description: "Configure approval processes for content and transactions", color: "orange" },
  { icon: Activity, title: "Audit Trail", description: "View system audit logs and user activity", color: "teal" },
  { icon: Settings, title: "System Settings", description: "Configure application settings and parameters", color: "slate" },
];

const colorMap: Record<string, string> = {
  blue: "from-blue-500/20 to-blue-500/5 text-blue-400",
  purple: "from-purple-500/20 to-purple-500/5 text-purple-400",
  gold: "from-gold-500/20 to-gold-500/5 text-gold-500",
  emerald: "from-emerald-500/20 to-emerald-500/5 text-emerald-400",
  cyan: "from-cyan-500/20 to-cyan-500/5 text-cyan-400",
  rose: "from-rose-500/20 to-rose-500/5 text-rose-400",
  orange: "from-orange-500/20 to-orange-500/5 text-orange-400",
  teal: "from-teal-500/20 to-teal-500/5 text-teal-400",
  slate: "from-slate-500/20 to-slate-500/5 text-slate-400",
};

export const metadata = {
  title: "Admin CMS",
  description: "Content management system for Bank Sumut Treasury Portal administration.",
};

export default function AdminPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <PageHeader
          title="Admin CMS"
          description="Content management system for Bank Sumut Treasury Portal. Manage news, research, users, and system settings."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {adminModules.map((mod, i) => (
            <MotionDiv key={mod.title} delay={i * 0.06} className="glass-card-interactive p-6">
              <div className={cn(
                "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-5",
                colorMap[mod.color]
              )}>
                <mod.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{mod.title}</h3>
              <p className="text-sm text-white/45 leading-relaxed">{mod.description}</p>
            </MotionDiv>
          ))}
        </div>

        {/* Quick Stats */}
        <MotionDiv className="glass-card p-6 mt-8" delay={0.4}>
          <h2 className="card-title mb-5">System Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Total Users", value: "24" },
              { label: "Active Sessions", value: "8" },
              { label: "Articles Published", value: "1,245" },
              { label: "Reports Uploaded", value: "386" },
            ].map((stat) => (
              <div key={stat.label} className="p-4 rounded-xl bg-white/[0.02] text-center">
                <div className="text-2xl font-bold font-manrope text-white mb-1">{stat.value}</div>
                <div className="text-xs text-white/30 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </MotionDiv>
      </div>
    </div>
  );
}
