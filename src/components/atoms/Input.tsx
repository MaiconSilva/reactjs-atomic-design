import { forwardRef, InputHTMLAttributes, memo } from 'react';
import { LucideIcon, Search } from 'lucide-react';
import { Icon } from './Icon';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: LucideIcon;
  hasError?: boolean;
}

const InputComponent = forwardRef<HTMLInputElement, InputProps>(
  ({ icon, hasError, className = '', ...props }, ref) => {
    return (
      <div className="relative w-full">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <Icon icon={icon} size="sm" className="text-text-muted" />
          </div>
        )}
        <input
          ref={ref}
          className={`
            w-full h-10
            ${icon ? 'pl-10' : 'pl-4'} pr-4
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
      </div>
    );
  }
);

InputComponent.displayName = 'Input';

export const Input = memo(InputComponent);

// SearchInput variant
export interface SearchInputProps extends Omit<InputProps, 'icon'> {
  debounceMs?: number;
}

export const SearchInput = memo(function SearchInput({
  placeholder = 'Buscar...',
  className = '',
  ...props
}: SearchInputProps) {
  return (
    <Input
      icon={Search}
      placeholder={placeholder}
      className={`w-full sm:w-96 ${className}`}
      {...props}
    />
  );
});
