import { clsx } from 'clsx';
import { forwardRef } from 'react';

const Input = forwardRef(function Input({ label, error, icon: Icon, className = '', id, ...props }, ref) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-text mb-1.5">{label}</label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="w-4 h-4 text-text-lighter" />
          </div>
        )}
        <input
          ref={ref} id={inputId}
          className={clsx(
            'w-full px-4 py-2.5 rounded-lg border text-sm text-text placeholder:text-text-lighter transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary',
            error ? 'border-error focus:ring-error/20 focus:border-error' : 'border-border hover:border-primary-300',
            Icon && 'pl-10', className
          )}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs text-error">{error}</p>}
    </div>
  );
});

export default Input;
