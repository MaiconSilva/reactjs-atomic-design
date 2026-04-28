import { forwardRef, memo } from 'react';
import { Label } from '../atoms/Label';
import { InputBase, InputBaseProps } from '../atoms/InputBase';

export interface FormFieldProps extends InputBaseProps {
  label?: string;
  error?: string;
}

const FormFieldComponent = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, hasError, className = '', ...props }, ref) => {
    return (
      <div className={`w-full ${className}`}>
        {label && <Label>{label}</Label>}
        <InputBase ref={ref} hasError={hasError || !!error} className={label ? 'mt-1.5' : ''} {...props} />
        {error && (
          <span className="text-status-danger text-xs mt-1.5 block font-medium">
            {error}
          </span>
        )}
      </div>
    );
  }
);

FormFieldComponent.displayName = 'FormField';

export const FormField = memo(FormFieldComponent);
