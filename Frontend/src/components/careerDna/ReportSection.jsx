import { clsx } from 'clsx';

export default function ReportSection({ icon, title, children, className = '', accentColor = 'primary' }) {
  const colors = {
    primary: 'bg-primary-50 text-primary', blue: 'bg-blue-50 text-blue-600',
    amber: 'bg-amber-50 text-amber-600', purple: 'bg-purple-50 text-purple-600',
    emerald: 'bg-emerald-50 text-emerald-600',
  };
  return (
    <div className={clsx('bg-surface rounded-xl border border-border p-6', className)}>
      <div className="flex items-center gap-3 mb-4">
        <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center text-lg', colors[accentColor])}>{icon}</div>
        <h3 className="text-base font-semibold text-text">{title}</h3>
      </div>
      <div className="text-sm text-text-light leading-relaxed">{children}</div>
    </div>
  );
}
