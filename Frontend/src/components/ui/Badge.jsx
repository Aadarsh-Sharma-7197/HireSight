import { clsx } from 'clsx';

const variants = {
  primary: 'bg-accent-subtle text-primary-700 border-primary-200',
  success: 'bg-success-subtle text-emerald-700 border-emerald-200',
  warning: 'bg-warning-subtle text-amber-700 border-amber-200',
  error: 'bg-error-subtle text-red-700 border-red-200',
  info: 'bg-info-subtle text-blue-700 border-blue-200',
  neutral: 'bg-surface-raised text-text-light border-border-strong',
};

const dotColors = {
  primary: 'bg-accent',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  error: 'bg-red-500',
  info: 'bg-blue-500',
  neutral: 'bg-text-lighter',
};

export default function Badge({
  children,
  variant = 'primary',
  dot = false,
  className = '',
}) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5',
        'rounded-full text-xs font-semibold tracking-wide uppercase border',
        'font-[family-name:var(--font-body)]',
        variants[variant],
        className
      )}
    >
      {dot && (
        <span
          className={clsx('w-1.5 h-1.5 rounded-full', dotColors[variant])}
        />
      )}
      {children}
    </span>
  );
}
