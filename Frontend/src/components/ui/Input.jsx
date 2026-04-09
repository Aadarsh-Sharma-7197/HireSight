import { clsx } from 'clsx';
import { forwardRef } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const Input = forwardRef(function Input(
  { label, error, success, icon: Icon, className = '', id, ...props },
  ref
) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="label-caps block text-text-light mb-2"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Icon className="w-[18px] h-[18px] text-text-lighter" />
          </div>
        )}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'w-full h-11 px-4 rounded-[var(--radius-lg)] border text-sm text-text',
            'font-[family-name:var(--font-body)]',
            'placeholder:text-text-lighter',
            'transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]',
            'focus:outline-none focus:border-accent',
            error
              ? 'border-error focus:shadow-[var(--shadow-focus-error)]'
              : 'border-border-strong hover:border-primary-400 focus:shadow-[var(--shadow-focus)]',
            success && 'border-success',
            Icon && 'pl-11',
            (error || success) && 'pr-10',
            className
          )}
          {...props}
        />
        {error && (
          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
            <AlertCircle className="w-[18px] h-[18px] text-error" />
          </div>
        )}
        {success && !error && (
          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
            <CheckCircle2 className="w-[18px] h-[18px] text-success" />
          </div>
        )}
      </div>
      {error && typeof error === 'string' && (
        <p className="mt-1.5 text-xs text-error flex items-center gap-1">
          <AlertCircle className="w-3 h-3 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
