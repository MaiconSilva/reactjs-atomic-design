import { forwardRef, InputHTMLAttributes } from 'react';

interface ToggleProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
}

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ label, description, className = '', checked, ...props }, ref) => {
    return (
      <div className={`flex items-center justify-between py-2 ${className}`}>
        <div className="flex flex-col gap-0.5">
          {label && (
            <span className="text-sm font-medium text-text-primary">{label}</span>
          )}
          {description && (
            <span className="text-xs text-text-muted">
              {description}
            </span>
          )}
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            ref={ref}
            type="checkbox"
            checked={checked}
            className="sr-only peer"
            {...props}
          />
          <div
            className={`
              w-11 h-6 bg-brand-sky/50 rounded-full
              border border-brand-slate
              peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-brand-slate/30
              transition-all duration-200 ease-out-expo
              after:content-[''] after:absolute after:top-[3px] after:left-[3px]
              after:bg-white after:rounded-full after:h-[18px] after:w-[18px]
              after:shadow-sm
              after:transition-all after:duration-200 after:ease-out-expo
              peer-checked:after:translate-x-5
              peer-checked:bg-brand-slate peer-checked:border-brand-slate
            `}
          />
        </label>
      </div>
    );
  }
);

Toggle.displayName = 'Toggle';
