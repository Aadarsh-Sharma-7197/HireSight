import { Users, BadgeCheck, TrendingUp, Layers } from "lucide-react";

const CARDS = [
  { label: "Total Students",  key: "totalStudents",       icon: Users,       color: "text-feat-blue",   bg: "bg-feat-blue/10",    border: "border-feat-blue/15"   },
  { label: "Verified",        key: "verifiedCount",        icon: BadgeCheck,  color: "text-success",     bg: "bg-success-subtle",  border: "border-success/15",    valueFn: (s) => `${s.verifiedCount} (${s.verifiedPercentage}%)` },
  { label: "Avg. Readiness",  key: "avgReadiness",         icon: Layers,      color: "text-feat-amber",  bg: "bg-warning-subtle",  border: "border-feat-amber/15", suffix: "%" },
  { label: "Active Domains",  key: "domainDistribution",   icon: TrendingUp,  color: "text-feat-purple", bg: "bg-feat-purple/10",  border: "border-feat-purple/15", valueFn: (s) => s.domainDistribution?.length ?? 0 },
];

export default function BatchHighlightCards({ batchStats }) {
  if (!batchStats) return null;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {CARDS.map((c) => {
        const value = c.valueFn ? c.valueFn(batchStats) : (batchStats[c.key] ?? "—");
        return (
          <div
            key={c.label}
            className={`bg-surface rounded-[var(--radius-xl)] border ${c.border} p-5 hover:shadow-[var(--shadow-md)] transition-all duration-200`}
          >
            <div className={`w-9 h-9 ${c.bg} rounded-[var(--radius-md)] flex items-center justify-center mb-4`}>
              <c.icon className={`w-4.5 h-4.5 ${c.color}`} />
            </div>
            <p className="text-xl font-bold font-display text-text tabular-nums tracking-tight">
              {value}{c.suffix || ""}
            </p>
            <p className="text-xs text-text-lighter mt-1">{c.label}</p>
          </div>
        );
      })}
    </div>
  );
}