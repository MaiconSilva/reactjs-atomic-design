import { forwardRef, SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectBaseProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[];
  placeholder?: string;
  hasError?: boolean;
}

export const SelectBase = forwardRef<HTMLSelectElement, SelectBaseProps>(
  ({ options, placeholder, hasError, className = '', ...props }, ref) => {
    return (
      <div className="relative w-full">
        <select
          ref={ref}
          className={`
            w-full h-11 pl-3.5 pr-10 appearance-none
            bg-white
            border rounded-lg
            text-sm text-text-primary
            focus:outline-none focus:ring-2 focus:ring-brand-slate/30
            cursor-pointer
            transition-all duration-150
            ${hasError ? 'border-status-danger focus:ring-status-danger/20' : 'border-brand-slate'}
            ${className}
          `}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <ChevronDown className="w-4 h-4 text-text-muted" />
        </div>
      </div>
    );
  }
);

SelectBase.displayName = 'SelectBase';
