import { forwardRef } from 'react';
import { Label } from '../atoms/Label';
import { RadioGroupBase, RadioGroupBaseProps } from '../atoms/RadioGroupBase';

export interface RadioFieldProps extends RadioGroupBaseProps {
  label: string;
}

export const RadioField = forwardRef<HTMLInputElement, RadioFieldProps>(
  ({ label, className = '', ...props }, ref) => {
    return (
      <div className={`w-full ${className}`}>
        <Label>{label}</Label>
        <RadioGroupBase ref={ref} className="mt-1.5" {...props} />
      </div>
    );
  }
);

RadioField.displayName = 'RadioField';
