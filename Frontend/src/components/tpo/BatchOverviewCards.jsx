import { Users, BadgeCheck, TrendingUp, Layers } from "lucide-react";

const cards = [
  {
    label: "Total Students", key: "totalStudents",
    icon: Users, color: "text-feat-blue", bg: "bg-feat-blue/10",
    bar: "bg-feat-blue", description: "Registered in the platform",
  },
  {
    label: "Verified Students", key: "verifiedCount",
    icon: BadgeCheck, color: "text-success", bg: "bg-success-subtle",
    bar: "bg-success", description: "Career DNA completed",
  },
  {
    label: "Verified Rate", key: "verifiedPercentage", suffix: "%",
    icon: TrendingUp, color: "text-feat-purple", bg: "bg-feat-purple/10",
    bar: "bg-feat-purple", description: "Of batch assessed",
  },
  {
    label: "Avg. Readiness", key: "avgReadiness", suffix: "%",
    icon: Layers, color: "text-feat-amber", bg: "bg-warning-subtle",
    bar: "bg-feat-amber", description: "Mean readiness index",
  },
];

export default function BatchOverviewCards({ stats, loading }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const raw = stats?.[card.key];
        const numVal = typeof raw === "number" ? raw : null;
        const barWidth = card.suffix === "%" && numVal !== null ? Math.min(numVal, 100) : null;

        return (
          <div
            key={card.key}
            className="group relative bg-surface rounded-[var(--radius-xl)] border border-border p-5 overflow-hidden hover:border-border-strong hover:shadow-[var(--shadow-md)] transition-all duration-300"
          >
            {/* Subtle background glow */}
            <div className={`absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-40 blur-2xl ${card.bg}`} />

            <div className="relative">
              <div className={`w-9 h-9 ${card.bg} rounded-[var(--radius-md)] flex items-center justify-center mb-4`}>
                <card.icon className={`w-4.5 h-4.5 ${card.color}`} />
              </div>

              {loading ? (
                <div className="h-8 w-24 skeleton rounded-[var(--radius-md)] mb-1" />
              ) : (
                <p className="text-2xl font-bold font-display text-text tabular-nums tracking-tight">
                  {raw ?? "—"}{card.suffix || ""}
                </p>
              )}

              <p className="text-xs font-semibold text-text mt-0.5">{card.label}</p>
              <p className="text-[10px] text-text-lighter mt-0.5">{card.description}</p>

              {/* Progress bar for % cards */}
              {barWidth !== null && !loading && (
                <div className="mt-3 h-1 bg-surface-tertiary rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${card.bar}`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}