import { forwardRef } from 'react';
import { Search } from 'lucide-react';
import { Label } from '../atoms/Label';
import { InputBase, InputBaseProps } from '../atoms/InputBase';
import { Icon } from '../atoms/Icon';

export interface CEPFieldProps extends Omit<InputBaseProps, 'onChange'> {
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSearch?: () => void;
  onBlur?: () => void;
  isLoading?: boolean;
  error?: string;
}

export const CEPField = forwardRef<HTMLInputElement, CEPFieldProps>(
  ({ label = 'CEP', value, onChange, onSearch, onBlur, isLoading, hasError, error, className = '', ...props }, ref) => {
    return (
      <div className={`w-full ${className}`}>
        <Label>{label}</Label>
        <div className="flex gap-2 mt-1.5">
          <InputBase
            ref={ref}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            placeholder="00000-000"
            maxLength={9}
            hasError={hasError || !!error}
            className="font-mono"
            {...props}
          />
          <button
            type="button"
            onClick={onSearch}
            disabled={isLoading || !onSearch}
            className="
              h-11 px-4
              bg-brand-slate text-brand-white
              rounded-lg font-medium text-sm
              hover:bg-brand-steel
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-all duration-150
              flex items-center gap-2
            "
          >
            <Icon icon={Search} size="sm" />
            Buscar
          </button>
        </div>
        {error && (
          <span className="text-status-danger text-xs mt-1.5 block font-medium">
            {error}
          </span>
        )}
      </div>
    );
  }
);

CEPField.displayName = 'CEPField';
