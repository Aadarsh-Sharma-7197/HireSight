import { clsx } from 'clsx';

const paddings = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export default function Card({
  children,
  className = '',
  hover = false,
  padding = 'md',
  ...props
}) {
  return (
    <div
      className={clsx(
        'bg-surface rounded-[var(--radius-xl)] border border-border',
        'shadow-[var(--shadow-sm)]',
        hover && [
          'transition-all duration-[var(--duration-slow)] ease-[var(--ease-out)]',
          'hover:-translate-y-0.5 hover:shadow-[var(--shadow-lg)]',
          'hover:border-accent/15',
        ],
        paddings[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return <div className={clsx('mb-4', className)}>{children}</div>;
}

export function CardTitle({ children, className = '' }) {
  return (
    <h3
      className={clsx(
        'text-lg font-semibold text-text font-[family-name:var(--font-display)]',
        className
      )}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ children, className = '' }) {
  return (
    <p className={clsx('text-sm text-text-light mt-1 leading-relaxed', className)}>
      {children}
    </p>
  );
}
