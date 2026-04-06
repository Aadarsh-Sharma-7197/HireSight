import { clsx } from 'clsx';

const variants = {
  primary: 'bg-primary-50 text-primary-700 border-primary-200',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  error: 'bg-red-50 text-red-700 border-red-200',
  info: 'bg-blue-50 text-blue-700 border-blue-200',
  neutral: 'bg-gray-50 text-gray-700 border-gray-200',
};

export default function Badge({ children, variant = 'primary', dot = false, className = '' }) {
  return (
    <span className={clsx(
      'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border',
      variants[variant], className
    )}>
      {dot && <span className={clsx('w-1.5 h-1.5 rounded-full',
        variant === 'primary' && 'bg-primary', variant === 'success' && 'bg-emerald-500',
        variant === 'warning' && 'bg-amber-500', variant === 'error' && 'bg-red-500',
        variant === 'info' && 'bg-blue-500', variant === 'neutral' && 'bg-gray-500',
      )} />}
      {children}
    </span>
  );
}
