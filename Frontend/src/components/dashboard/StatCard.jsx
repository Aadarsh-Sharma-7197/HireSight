import { clsx } from "clsx";

/**
 * Premium SaaS StatCard — clean metrics display.
 */
export default function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  trendUp,
  active = false,
  className,
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        "flex-1 min-w-[140px] bg-surface rounded-xl",
        "border border-border p-4",
        "shadow-sm",
        "transition-all duration-200 ease-out",
        active && "border-brand/20 shadow-md ring-1 ring-brand/10",
        onClick && "cursor-pointer hover:shadow-md hover:border-border-strong",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-text-muted mb-1">{label}</p>
          <p className="text-xl font-semibold text-text font-heading font-tabular">{value}</p>
          {trend && (
            <p
              className={clsx(
                "text-xs mt-1 font-medium",
                trendUp ? "text-success" : "text-danger",
              )}
            >
              {trend}
            </p>
          )}
        </div>
        {Icon && (
          <div
            className={clsx(
              "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
              active
                ? "bg-brand-subtle text-brand"
                : "bg-surface-muted text-text-dim",
            )}
          >
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  );
}
