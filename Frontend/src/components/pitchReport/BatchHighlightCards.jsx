import { Users, BadgeCheck, TrendingUp, Layers } from "lucide-react";

export default function BatchHighlightCards({ batchStats }) {
  if (!batchStats) return null;
  const cards = [
    { label: "Total Students", value: batchStats.totalStudents, icon: Users, color: "text-feat-blue", bg: "bg-feat-blue/10" },
    { label: "Verified", value: `${batchStats.verifiedCount} (${batchStats.verifiedPercentage}%)`, icon: BadgeCheck, color: "text-success", bg: "bg-success-subtle" },
    { label: "Avg. Readiness", value: `${batchStats.avgReadiness}%`, icon: Layers, color: "text-feat-amber", bg: "bg-warning-subtle" },
    { label: "Active Domains", value: batchStats.domainDistribution?.length ?? 0, icon: TrendingUp, color: "text-feat-purple", bg: "bg-feat-purple/10" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((c) => (
        <div key={c.label} className="bg-surface border border-border rounded-xl p-4 shadow-sm">
          <div className={`w-8 h-8 ${c.bg} rounded-lg flex items-center justify-center mb-3`}>
            <c.icon className={`w-4 h-4 ${c.color}`} />
          </div>
          <p className="text-lg font-bold font-display text-text tabular-nums">{c.value}</p>
          <p className="text-xs text-text-lighter mt-0.5">{c.label}</p>
        </div>
      ))}
    </div>
  );
}
