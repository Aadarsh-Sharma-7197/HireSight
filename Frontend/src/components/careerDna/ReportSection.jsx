import { clsx } from 'clsx';

const accentMap = {
  primary: 'border-l-accent',
  blue: 'border-l-blue-500',
  amber: 'border-l-amber-500',
  purple: 'border-l-purple-500',
  emerald: 'border-l-emerald-500',
  indigo: 'border-l-indigo-500',
  teal: 'border-l-teal-500',
  orange: 'border-l-orange-500',
};

export default function ReportSection({
  icon,
  title,
  children,
  className = '',
  accentColor = 'primary',
}) {
  return (
    <div
      className={clsx(
        'bg-surface border border-border p-6 sm:p-8',
        'border-l-4 transition-colors duration-300',
        accentMap[accentColor] || accentMap.primary,
        className
      )}
    >
      <div className="flex items-center gap-4 mb-3">
        <span role="img" aria-hidden="true" className="text-xl grayscale opacity-80">{icon}</span>
        <h3 className="text-sm tracking-widest uppercase font-semibold text-text font-[family-name:var(--font-mono)]">
          {title}
        </h3>
      </div>
      <div className="text-sm text-text-light leading-relaxed">{children}</div>
    </div>
  );
}
