import { forwardRef, useState, useEffect } from 'react';
import { Label } from '../atoms/Label';
import { InputBase, InputBaseProps } from '../atoms/InputBase';
import { parseCurrency } from '../../utils/formatters';

export interface CurrencyFieldProps extends Omit<InputBaseProps, 'onChange' | 'value'> {
  label: string;
  value: number;
  onChange: (value: number) => void;
  readOnly?: boolean;
}

export const CurrencyField = forwardRef<HTMLInputElement, CurrencyFieldProps>(
  ({ label, value, onChange, readOnly, className = '', ...props }, ref) => {
    const [displayValue, setDisplayValue] = useState('');

    useEffect(() => {
      if (!displayValue) {
        setDisplayValue(
          new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }).format(value)
        );
      }
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const inputValue = e.target.value;
      setDisplayValue(inputValue);
      onChange(parseCurrency(inputValue));
    };

    const handleBlur = () => {
      const numValue = parseCurrency(displayValue);
      setDisplayValue(
        new Intl.NumberFormat('pt-BR', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(numValue)
      );
    };

    return (
      <div className={`w-full ${className}`}>
        <Label>{label}</Label>
        <div className="relative group mt-1.5">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted font-mono text-sm z-10">
            R$
          </span>
          <InputBase
            ref={ref}
            type="text"
            value={displayValue}
            onChange={handleChange}
            onBlur={handleBlur}
            readOnly={readOnly}
            className="pl-10 font-mono"
            {...props}
          />
        </div>
      </div>
    );
  }
);

CurrencyField.displayName = 'CurrencyField';
