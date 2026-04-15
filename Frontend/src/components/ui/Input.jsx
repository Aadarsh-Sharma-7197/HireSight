import { clsx } from 'clsx';
import { forwardRef } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

/**
 * Premium SaaS Input — clean borders, subtle focus states, accessible labels.
 */
const Input = forwardRef(function Input(
  { label, error, success, icon: Icon, className = '', id, ...props },
  ref
) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-text"
        >
          {label}
        </label>
      )}
      <div className="relative group">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="w-4 h-4 text-text-dim group-focus-within:text-brand transition-colors duration-150" aria-hidden="true" />
          </div>
        )}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'w-full h-10 px-3 rounded-lg border text-sm text-text bg-white',
            'placeholder:text-text-dim',
            'transition-colors duration-150 ease-out',
            'focus:outline-none focus:ring-2 focus:ring-brand/15 focus:border-brand',
            error
              ? 'border-danger focus:ring-danger/15 focus:border-danger'
              : 'border-border hover:border-border-strong',
            success && !error && 'border-success focus:ring-success/15 focus:border-success',
            Icon && 'pl-10',
            (error || success) && 'pr-10',
            className
          )}
          {...props}
        />
        {error && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <AlertCircle className="w-4 h-4 text-danger" aria-hidden="true" />
          </div>
        )}
        {success && !error && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <CheckCircle2 className="w-4 h-4 text-success" aria-hidden="true" />
          </div>
        )}
      </div>
      {error && typeof error === 'string' && (
        <p className="text-xs font-medium text-danger mt-0.5" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
