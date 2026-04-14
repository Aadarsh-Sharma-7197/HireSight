import { clsx } from "clsx";

export default function LoadingState({
  message = "Loading...",
  size = "md",
  className,
  fullScreen = false,
}) {
  const sizeClasses = {
    sm: "w-6 h-6 border-2",
    md: "w-10 h-10 border-2",
    lg: "w-16 h-16 border-3",
  };

  const containerClasses = fullScreen
    ? "min-h-[70vh] flex items-center justify-center"
    : "flex items-center justify-center py-12";

  return (
    <div className={clsx(containerClasses, className)}>
      <div className="flex flex-col items-center gap-4">
        <div
          className={clsx(
            sizeClasses[size],
            "border-accent border-t-transparent rounded-full animate-spin",
          )}
        />
        {message && <p className="text-sm text-text-lighter">{message}</p>}
      </div>
    </div>
  );
}
