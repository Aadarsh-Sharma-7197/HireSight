import { clsx } from "clsx";
import { Search, X } from "lucide-react";

const TIERS = ["All", "Tier 1", "Tier 2", "Tier 3"];
const TYPES = ["All", "Product", "Service", "Consulting", "Startup", "R&D", "Analytics", "Agency"];

export default function CompanyFilters({ search, onSearch, tier, onTier, type, onType, total, filtered }) {
  const hasFilters = search || tier !== "All" || type !== "All";

  const clearAll = () => {
    onSearch("");
    onTier("All");
    onType("All");
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-lighter pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search companies, roles..."
            className={clsx(
              "w-full h-10 pl-9 pr-4 rounded-[var(--radius-lg)] border border-border bg-surface",
              "text-sm text-text placeholder:text-text-lighter",
              "transition-all duration-200",
              "focus:outline-none focus:border-accent/40 focus:shadow-[var(--shadow-focus)]",
              "hover:border-border-strong"
            )}
          />
          {search && (
            <button onClick={() => onSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-lighter hover:text-text">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex gap-2 flex-wrap">
          {TIERS.map((t) => (
            <button
              key={t}
              onClick={() => onTier(t)}
              className={clsx(
                "h-10 px-4 rounded-[var(--radius-lg)] text-sm font-medium border transition-all duration-150",
                tier === t
                  ? "bg-accent text-white border-accent shadow-[var(--shadow-sm)]"
                  : "bg-surface border-border text-text-light hover:border-border-strong hover:text-text"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {TYPES.map((t) => (
            <button
              key={t}
              onClick={() => onType(t)}
              className={clsx(
                "h-7 px-3 rounded-full text-xs font-semibold border transition-all duration-150",
                type === t
                  ? "bg-text text-surface border-text"
                  : "bg-surface border-border text-text-lighter hover:border-border-strong hover:text-text"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs text-text-lighter tabular-nums">
            {filtered} of {total} companies
          </span>
          {hasFilters && (
            <button onClick={clearAll} className="text-xs text-accent hover:underline font-medium">
              Clear filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}