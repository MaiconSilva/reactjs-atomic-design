import { forwardRef, InputHTMLAttributes } from 'react';

export interface RadioOption {
  value: string;
  label: string;
}

export interface RadioGroupBaseProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  options: RadioOption[];
}

export const RadioGroupBase = forwardRef<HTMLInputElement, RadioGroupBaseProps>(
  ({ options, className = '', value, onChange, name, ...props }, ref) => {
    return (
      <div className={`flex items-center gap-4 h-11 ${className}`}>
        {options.map((option) => {
          const isSelected = value === option.value;
          return (
            <label
              key={option.value}
              className={`
                flex items-center gap-2.5 cursor-pointer group
                px-3 py-2 rounded-lg
                transition-all duration-150
                ${isSelected ? 'bg-accent-cobaltSubtle' : 'hover:bg-surface-sunken'}
              `}
            >
              <input
                ref={isSelected ? ref : null}
                type="radio"
                name={name}
                value={option.value}
                checked={isSelected}
                onChange={onChange}
                className="
                  w-4 h-4
                  text-accent-cobalt
                  border-structure-border
                  focus:ring-accent-cobalt focus:ring-2
                  cursor-pointer
                "
                {...props}
              />
              <span className={`
                text-sm font-medium
                transition-colors duration-150
                ${isSelected ? 'text-accent-cobalt' : 'text-ink group-hover:text-ink'}
              `}>
                {option.label}
              </span>
            </label>
          );
        })}
      </div>
    );
  }
);

RadioGroupBase.displayName = 'RadioGroupBase';
