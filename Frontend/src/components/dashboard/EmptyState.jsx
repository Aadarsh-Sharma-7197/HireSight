import { clsx } from "clsx";
import Button from "../ui/Button";

/**
 * Premium EmptyState — clean illustration-style empty state with action.
 */
export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  actionVariant = "primary",
  className,
}) {
  return (
    <div
      className={clsx(
        "bg-surface border border-dashed border-border",
        "rounded-xl p-12 sm:p-16 text-center",
        className,
      )}
    >
      {Icon && (
        <div className="w-14 h-14 bg-surface-muted rounded-xl border border-border flex items-center justify-center mx-auto mb-5">
          <Icon className="w-6 h-6 text-text-dim" aria-hidden="true" />
        </div>
      )}
      <h3 className="font-semibold font-heading text-text text-base mb-2">
        {title}
      </h3>
      <p className="text-text-muted text-sm max-w-sm mx-auto leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <div className="mt-6">
          <Button variant={actionVariant} onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
