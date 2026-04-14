import { clsx } from "clsx";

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
        "flex-1 min-w-35 bg-surface rounded-xl",
        "border border-border p-4",
        "shadow-sm",
        "transition-all duration-350 ease-out",
        active && "border-accent/20 shadow-md",
        onClick && "cursor-pointer hover:-translate-y-0.5 hover:shadow-md",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="label-caps text-text-lighter mb-1">{label}</p>
          <p className="text-xl font-bold text-text font-display">{value}</p>
          {trend && (
            <p
              className={clsx(
                "text-xs mt-1 font-medium",
                trendUp ? "text-success" : "text-error",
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
                ? "bg-accent-subtle text-accent"
                : "bg-surface-raised text-text-lighter",
            )}
          >
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
    </div>
  );
}
