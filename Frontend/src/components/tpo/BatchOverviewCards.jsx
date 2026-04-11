import { Users, BadgeCheck, TrendingUp, Layers } from "lucide-react";

const cards = [
  { label: "Total Students", key: "totalStudents", icon: Users, color: "text-feat-blue", bg: "bg-feat-blue/10" },
  { label: "Verified Students", key: "verifiedCount", icon: BadgeCheck, color: "text-success", bg: "bg-success-subtle" },
  { label: "Verified %", key: "verifiedPercentage", icon: TrendingUp, color: "text-feat-purple", bg: "bg-feat-purple/10", suffix: "%" },
  { label: "Avg. Readiness Score", key: "avgReadiness", icon: Layers, color: "text-feat-amber", bg: "bg-warning-subtle", suffix: "%" },
];

export default function BatchOverviewCards({ stats, loading }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div key={card.key} className="bg-surface rounded-xl border border-border p-5 shadow-sm hover:shadow-md transition-shadow duration-200">
          <div className={`w-10 h-10 ${card.bg} rounded-lg flex items-center justify-center mb-4`}>
            <card.icon className={`w-5 h-5 ${card.color}`} />
          </div>
          {loading ? (
            <div className="h-8 w-20 skeleton rounded-md" />
          ) : (
            <p className="text-2xl font-bold font-display text-text tabular-nums">
              {stats?.[card.key] ?? "—"}{card.suffix || ""}
            </p>
          )}
          <p className="text-sm text-text-lighter mt-1">{card.label}</p>
        </div>
      ))}
    </div>
  );
}
