import React from 'react';
import { ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';

const Select = React.forwardRef(({ 
  label, 
  error, 
  className, 
  containerClassName,
  children, 
  icon: Icon,
  ...props 
}, ref) => {
  return (
    <div className={clsx("flex flex-col gap-1.5 w-full", containerClassName)}>
      {label && (
        <label className="text-[11px] font-bold text-text-muted uppercase tracking-widest ml-1">
          {label}
        </label>
      )}
      <div className="relative group">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim group-focus-within:text-brand transition-colors">
            <Icon size={18} />
          </div>
        )}
        <select
          ref={ref}
          className={clsx(
            "w-full h-12 bg-white border border-border rounded-xl px-4 text-sm font-semibold outline-none appearance-none transition-all cursor-pointer",
            "focus:border-brand focus:ring-4 focus:ring-brand/5 focus:shadow-sm",
            "hover:border-border-strong group-hover:bg-surface-muted/30",
            Icon ? "pl-11" : "pl-4",
            "pr-10",
            error ? "border-danger focus:border-danger focus:ring-danger/5" : "border-border",
            className
          )}
          {...props}
        >
          {children}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-dim group-hover:text-text transition-colors">
          <ChevronDown size={16} />
        </div>
      </div>
      {error && (
        <p className="text-[10px] font-bold text-danger ml-1 animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
});

Select.displayName = "Select";

export default Select;
