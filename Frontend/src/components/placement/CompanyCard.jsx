import { clsx } from "clsx";
import { Briefcase, IndianRupee, Building2, Info } from "lucide-react";
import Badge from "../ui/Badge";

const TIER_STYLES = {
  "Tier 1": { badge: "success",  dot: true  },
  "Tier 2": { badge: "warning",  dot: true  },
  "Tier 3": { badge: "neutral",  dot: false },
};

const TYPE_COLORS = {
  Product:    "bg-violet-500/8  text-violet-700  border-violet-200",
  Service:    "bg-blue-500/8    text-blue-700    border-blue-200",
  Consulting: "bg-amber-500/8   text-amber-700   border-amber-200",
  Startup:    "bg-pink-500/8    text-pink-700    border-pink-200",
  "R&D":      "bg-indigo-500/8  text-indigo-700  border-indigo-200",
  Analytics:  "bg-orange-500/8  text-orange-700  border-orange-200",
  Agency:     "bg-rose-500/8    text-rose-700    border-rose-200",
};

export default function CompanyCard({ company, index }) {
  const tier = TIER_STYLES[company.tier] || TIER_STYLES["Tier 3"];
  const typeStyle = TYPE_COLORS[company.type] || "bg-surface-raised text-text-light border-border";

  return (
    <div className={clsx(
      "group flex flex-col sm:flex-row sm:items-center gap-4",
      "bg-surface border border-border rounded-[var(--radius-lg)] px-5 py-4",
      "hover:border-accent/20 hover:shadow-[var(--shadow-md)]",
      "transition-all duration-200"
    )}>
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className="w-9 h-9 rounded-[var(--radius-md)] bg-surface-raised border border-border flex items-center justify-center shrink-0 text-sm font-bold text-text-lighter font-mono tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-semibold text-text text-sm font-display truncate">{company.name}</span>
            <Badge variant={tier.badge} dot={tier.dot}>{company.tier}</Badge>
            <span className={clsx("inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border", typeStyle)}>
              {company.type}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-lighter">
            <span className="flex items-center gap-1">
              <Briefcase className="w-3 h-3 shrink-0" />
              {company.roles?.slice(0, 2).join(", ")}
              {company.roles?.length > 2 && <span className="text-text-lighter">+{company.roles.length - 2}</span>}
            </span>
            <span className="flex items-center gap-1">
              <Building2 className="w-3 h-3 shrink-0" />
              {company.hiringMode}
            </span>
          </div>

          {company.notes && (
            <p className="flex items-start gap-1.5 mt-1.5 text-xs text-text-lighter leading-snug">
              <Info className="w-3 h-3 mt-0.5 shrink-0" />
              {company.notes}
            </p>
          )}
        </div>
      </div>

      <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-1 shrink-0">
        <div className="flex items-center gap-1 text-sm font-semibold text-text font-mono tabular-nums">
          <IndianRupee className="w-3.5 h-3.5 text-accent" />
          {company.avgCtc}
        </div>
        <span className="text-[10px] text-text-lighter uppercase tracking-wider">Avg CTC</span>
      </div>
    </div>
  );
}