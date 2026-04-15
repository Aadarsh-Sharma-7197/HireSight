import { clsx } from "clsx";

/**
 * Refined ReportSection for Premium SaaS Design
 */

const accentMap = {
  primary: "border-l-brand bg-brand/5 border-brand/20",
  blue: "border-l-blue-500 bg-blue-50/30 border-blue-100",
  amber: "border-l-amber-500 bg-amber-50/30 border-amber-100",
  purple: "border-l-indigo-500 bg-indigo-50/30 border-indigo-100",
  emerald: "border-l-emerald-500 bg-emerald-50/30 border-emerald-100",
  indigo: "border-l-brand bg-bg border-border",
  teal: "border-l-teal-500 bg-teal-50/30 border-teal-100",
  orange: "border-l-orange-500 bg-orange-50/30 border-orange-100",
};

export default function ReportSection({
  icon: Icon,
  title,
  children,
  className = "",
  accentColor = "primary",
}) {
  return (
    <div
      className={clsx(
        "rounded-lg border p-6 transition-all duration-300",
        "border-l-[6px]",
        accentMap[accentColor] || accentMap.primary,
        className
      )}
    >
      <div className="flex items-center gap-3 mb-4">
        {Icon && (
          <div className="text-text-dim opacity-70">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <h3 className="text-[11px] tracking-[0.1em] uppercase font-bold text-text-dim select-none">
          {title}
        </h3>
      </div>
      <div className="text-sm text-text leading-relaxed font-medium">
        {children}
      </div>
    </div>
  );
}
