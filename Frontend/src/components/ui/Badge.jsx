import { clsx } from "clsx";

/**
 * Premium SaaS Badge — clean, pill-shaped, consistent color system.
 */
const variants = {
  primary: "bg-brand-subtle text-brand border-brand/15",
  success: "bg-success-light text-success border-success/15",
  warning: "bg-warning-light text-warning border-warning/15",
  error: "bg-danger-light text-danger border-danger/15",
  neutral: "bg-surface-muted text-text-muted border-border",
  outline: "bg-transparent text-text-secondary border-border",
  info: "bg-info-light text-info border-info/15",
};

const sizeClasses = {
  sm: "px-2 py-0.5 text-[11px]",
  md: "px-2.5 py-0.5 text-xs",
  lg: "px-3 py-1 text-xs",
};

export default function Badge({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  className = "",
  ...props
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center justify-center font-bold tracking-tight border rounded-full",
        variants[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {Icon && <Icon className="mr-1 w-3 h-3 shrink-0" aria-hidden="true" />}
      {children}
    </span>
  );
}
