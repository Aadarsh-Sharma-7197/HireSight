import { clsx } from "clsx";
import { Loader2 } from "lucide-react";

/**
 * Premium LoadingState — clean spinner with subtle message.
 */
export default function LoadingState({
  message = "Loading…",
  size = "md",
  className,
  fullScreen = false,
}) {
  const sizeClasses = {
    sm: "w-5 h-5 border-2",
    md: "w-8 h-8 border-2",
    lg: "w-12 h-12 border-[3px]",
  };

  const containerClasses = fullScreen
    ? "min-h-[60vh] flex items-center justify-center"
    : "flex items-center justify-center py-16";

  return (
    <div className={clsx(containerClasses, className)}>
      <div className="flex flex-col items-center gap-4">
        <div
          className={clsx(
            sizeClasses[size],
            "border-brand border-t-transparent rounded-full animate-spin"
          )}
        />
        {message && (
          <p className="text-sm font-medium text-text-muted">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
