import { clsx } from "clsx";
import { Loader2 } from "lucide-react";

/**
 * Premium SaaS Button — consistent, minimal, and intentional.
 * Follows 8px spacing grid.
 */
const variants = {
  primary:
    "bg-brand text-white shadow-sm hover:bg-brand-hover active:bg-brand-hover/90",
  secondary:
    "bg-white text-text border border-border shadow-xs hover:bg-surface-muted hover:border-border-strong active:bg-surface-muted",
  outline:
    "border border-border bg-transparent text-text-secondary hover:bg-surface-muted hover:border-border-strong active:bg-surface-muted",
  ghost:
    "text-text-muted hover:bg-surface-muted hover:text-text active:bg-surface-muted",
  danger:
    "bg-danger text-white hover:bg-danger/90 active:bg-danger/80 shadow-sm",
};

const sizes = {
  sm: "h-8 px-3.5 text-[13px] rounded-xl gap-2",
  md: "h-10 px-5 text-sm rounded-xl gap-2.5",
  lg: "h-12 px-6 text-[15px] rounded-2xl gap-3",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  icon: Icon,
  iconRight: IconRight,
  className = "",
  ...props
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      disabled={isDisabled}
      className={clsx(
        "relative inline-flex items-center justify-center font-semibold cursor-pointer",
        "transition-colors duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 focus-visible:ring-offset-2",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="w-4 h-4 animate-spin text-current" aria-hidden="true" />
        </span>
      )}
      <span
        className={clsx(
          "inline-flex items-center gap-2",
          loading && "invisible",
        )}
      >
        {Icon && <Icon className={clsx(size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4")} aria-hidden="true" />}
        {children}
        {IconRight && <IconRight className={clsx(size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4")} aria-hidden="true" />}
      </span>
    </button>
  );
}
