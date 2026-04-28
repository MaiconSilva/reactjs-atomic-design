import { forwardRef } from 'react';
import { Label } from '../atoms/Label';
import { SelectBase, SelectBaseProps } from '../atoms/SelectBase';

export interface SelectFieldProps extends SelectBaseProps {
  label: string;
  error?: string;
}

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ label, error, hasError, className = '', ...props }, ref) => {
    return (
      <div className={`w-full ${className}`}>
        <Label>{label}</Label>
        <SelectBase ref={ref} hasError={hasError || !!error} className="mt-1.5" {...props} />
        {error && (
          <span className="text-status-danger text-xs mt-1.5 block font-medium">
            {error}
          </span>
        )}
      </div>
    );
  }
);

SelectField.displayName = 'SelectField';
