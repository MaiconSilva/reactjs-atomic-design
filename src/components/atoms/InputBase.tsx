import { forwardRef, InputHTMLAttributes, memo } from 'react';

export interface InputBaseProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

const InputBaseComponent = forwardRef<HTMLInputElement, InputBaseProps>(
  ({ hasError, className = '', ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`
          w-full h-11 px-3.5
          bg-white
          border rounded-lg
          text-sm text-text-primary placeholder:text-text-muted
          focus:outline-none focus:ring-2 focus:ring-brand-slate/30
          disabled:bg-brand-sky/30 disabled:text-text-muted disabled:cursor-not-allowed
          transition-all duration-150
          ${hasError ? 'border-status-danger focus:ring-status-danger/20' : 'border-brand-slate'}
          ${className}
        `}
        {...props}
      />
    );
  }
);

InputBaseComponent.displayName = 'InputBase';

export const InputBase = memo(InputBaseComponent);
