import { clsx } from "clsx";

/**
 * Skeleton loading placeholder — smooth pulse animation.
 */
export function Skeleton({ className = "", ...props }) {
  return (
    <div
      className={clsx(
        "bg-surface-muted/80 border border-border/20 rounded-lg animate-pulse",
        className
      )}
      {...props}
    />
  );
}

/**
 * Skeleton card for loading states.
 */
export function SkeletonCard({ lines = 3, className = "" }) {
  return (
    <div className={clsx("bg-surface border border-border rounded-xl p-6 space-y-4", className)}>
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-lg" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={clsx("h-3", i === lines - 1 ? "w-2/3" : "w-full")}
        />
      ))}
    </div>
  );
}

/**
 * Skeleton row for table/list loading states.
 */
export function SkeletonRow({ className = "" }) {
  return (
    <div className={clsx("flex items-center gap-4 p-4", className)}>
      <Skeleton className="w-9 h-9 rounded-lg shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3.5 w-2/5" />
        <Skeleton className="h-3 w-3/5" />
      </div>
      <Skeleton className="h-3 w-16" />
    </div>
  );
}
