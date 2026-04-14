import { clsx } from "clsx";

/**
 * Premium DashboardHeader — clean section header with optional actions.
 */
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
        "flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6",
        className,
      )}
    >
      <div className="space-y-1">
        {badge && (
          <div className="flex items-center gap-2 mb-2">
            {Icon && (
              <div className="w-8 h-8 rounded-lg bg-white border border-border flex items-center justify-center shadow-xs">
                <Icon className="w-4 h-4 text-brand" aria-hidden="true" />
              </div>
            )}
            <span className="text-[10px] font-bold text-brand uppercase tracking-widest">{badge}</span>
          </div>
        )}
        <h1 className="text-3xl font-bold font-heading text-text tracking-tight animate-in slide-in-from-left-4 duration-500">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-text-muted max-w-lg leading-relaxed">{subtitle}</p>
        )}
      </div>
      {actions && (
        <div className="flex items-center gap-2 shrink-0">{actions}</div>
      )}
    </div>
  );
}
