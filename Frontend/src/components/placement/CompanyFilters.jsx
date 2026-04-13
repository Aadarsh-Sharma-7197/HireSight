import { clsx } from "clsx";
import { Search, X, ChevronDown } from "lucide-react";

const TIERS = ["All", "Tier 1", "Tier 2", "Tier 3"];
const TYPES = ["All", "Product", "Service", "Consulting", "Startup", "R&D", "Analytics", "Agency"];

export default function CompanyFilters({ search, onSearch, tier, onTier, type, onType, total, filtered }) {
  const hasFilters = search || tier !== "All" || type !== "All";

  return (
    <div className="space-y-4">
      {/* Search + tier row */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-lighter pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search companies, roles, notes..."
            className={clsx(
              "w-full h-10 pl-10 pr-9 rounded-[var(--radius-lg)] border border-border bg-surface",
              "text-sm text-text placeholder:text-text-lighter",
              "focus:outline-none focus:border-accent/40 focus:shadow-[var(--shadow-focus)]",
              "hover:border-border-strong transition-all duration-200"
            )}
          />
          {search && (
            <button
              onClick={() => onSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center text-text-lighter hover:text-text hover:bg-surface-raised transition-all duration-150"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        <div className="flex gap-1.5 flex-wrap">
          {TIERS.map((t) => (
            <button
              key={t}
              onClick={() => onTier(t)}
              className={clsx(
                "h-10 px-4 rounded-[var(--radius-lg)] text-sm font-semibold border transition-all duration-150",
                tier === t
                  ? "bg-accent text-white border-accent shadow-[0_2px_8px_rgba(13,147,115,0.25)]"
                  : "bg-surface border-border text-text-lighter hover:border-border-strong hover:text-text"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Type pills + count */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex gap-1.5 flex-wrap">
          {TYPES.map((t) => (
            <button
              key={t}
              onClick={() => onType(t)}
              className={clsx(
                "h-7 px-3 rounded-full text-[11px] font-bold border uppercase tracking-wide transition-all duration-150",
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
          <span className="text-xs text-text-lighter tabular-nums font-mono">
            {filtered} of {total}
          </span>
          {hasFilters && (
            <button
              onClick={() => { onSearch(""); onTier("All"); onType("All"); }}
              className="text-xs font-semibold text-accent hover:underline"
            >
              Clear all
            </button>
          )}
        </div>
      </div>
    </div>
  );
}