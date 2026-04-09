import { clsx } from 'clsx';
import { Loader2 } from 'lucide-react';

const variants = {
  primary:
    'bg-accent text-white shadow-sm hover:bg-accent-hover active:bg-accent-active',
  secondary:
    'bg-accent-subtle text-primary-700 hover:bg-primary-100 active:bg-primary-200',
  outline:
    'border border-border-strong bg-surface text-text hover:bg-surface-secondary hover:border-accent/30 active:bg-surface-tertiary',
  ghost:
    'text-text-light hover:bg-surface-raised hover:text-text active:bg-surface-tertiary',
  danger:
    'bg-error text-white hover:bg-red-600 active:bg-red-700 shadow-sm',
};

const sizes = {
  sm: 'h-8 px-3.5 text-sm rounded-[var(--radius-md)] gap-1.5',
  md: 'h-10 px-5 text-sm rounded-[var(--radius-lg)] gap-2',
  lg: 'h-12 px-7 text-base rounded-[var(--radius-lg)] gap-2',
  xl: 'h-13 px-8 text-base rounded-[var(--radius-xl)] gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon: Icon,
  iconRight: IconRight,
  className = '',
  ...props
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      disabled={isDisabled}
      className={clsx(
        'relative inline-flex items-center justify-center font-semibold cursor-pointer',
        'font-[family-name:var(--font-display)]',
        'transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]',
        'hover:scale-[1.02] active:scale-[0.98]',
        'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/25',
        'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="w-4 h-4 animate-spin" />
        </span>
      )}
      <span
        className={clsx(
          'inline-flex items-center gap-inherit',
          loading && 'invisible'
        )}
      >
        {Icon && <Icon className="w-4 h-4 shrink-0" />}
        {children}
        {IconRight && <IconRight className="w-4 h-4 shrink-0" />}
      </span>
    </button>
  );
}
