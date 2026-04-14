import { clsx } from "clsx";
import Button from "../ui/Button";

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
        "bg-surface border border-border",
        "rounded-2xl p-12 sm:p-16 text-center",
        className,
      )}
    >
      {Icon && (
        <div className="w-16 h-16 bg-surface-raised rounded-2xl border border-border flex items-center justify-center mx-auto mb-5">
          <Icon className="w-7 h-7 text-text-lighter" />
        </div>
      )}
      <h3 className="font-bold font-display text-text text-lg mb-2 tracking-tight">
        {title}
      </h3>
      <p className="text-text-lighter text-sm max-w-sm mx-auto leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <div className="mt-8">
          <Button variant={actionVariant} onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
