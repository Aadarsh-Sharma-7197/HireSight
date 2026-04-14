import { clsx } from "clsx";

export default function DashboardHeader({
  title,
  subtitle,
  badge,
  icon: Icon,
  actions,
  className,
}) {
  return (
    <div
      className={clsx(
        "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4",
        className,
      )}
    >
      <div>
        {badge && (
          <div className="flex items-center gap-2 mb-2">
            {Icon && (
              <div className="w-7 h-7 rounded-md bg-accent-subtle flex items-center justify-center">
                <Icon className="w-3.5 h-3.5 text-accent" />
              </div>
            )}
            <span className="label-caps text-accent">{badge}</span>
          </div>
        )}
        <h1 className="text-2xl font-bold font-display text-text tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-text-lighter mt-1">{subtitle}</p>
        )}
      </div>
      {actions && (
        <div className="flex items-center gap-2 shrink-0">{actions}</div>
      )}
    </div>
  );
}
