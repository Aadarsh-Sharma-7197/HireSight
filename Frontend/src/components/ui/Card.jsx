import { clsx } from 'clsx';

/**
 * Premium SaaS Card — 16px radius, subtle shadows, clean borders.
 * Consistent with 8px spacing grid.
 */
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
        'rounded-xl border border-border shadow-sm',
        !className.includes('bg-') && 'bg-surface',
        hover && 'hover:shadow-md hover:border-border-strong transition-shadow duration-200',
        paddings[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '', border = true }) {
  return (
    <div className={clsx(
      'flex flex-col gap-1 mb-4',
      border && 'border-b border-border pb-4 -mx-6 px-6 mb-6',
      className
    )}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className = '' }) {
  return (
    <h3
      className={clsx(
        'text-base font-semibold text-text leading-tight tracking-tight font-heading',
        className
      )}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ children, className = '' }) {
  return (
    <p className={clsx('text-sm text-text-muted leading-relaxed', className)}>
      {children}
    </p>
  );
}

export function CardContent({ children, className = '' }) {
  return <div className={clsx('', className)}>{children}</div>;
}

export function CardFooter({ children, className = '', border = true }) {
  return (
    <div className={clsx(
      'flex items-center pt-4',
      border && 'border-t border-border mt-6 -mx-6 px-6 pt-6',
      className
    )}>
      {children}
    </div>
  );
}
