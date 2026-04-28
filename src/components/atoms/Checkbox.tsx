import { forwardRef, InputHTMLAttributes, memo } from 'react';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  indeterminate?: boolean;
}

const CheckboxComponent = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className = '', indeterminate, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type="checkbox"
        data-indeterminate={indeterminate}
        className={`
          w-4 h-4
          rounded
          border-structure-border
          bg-white
          text-accent-cobalt
          focus:ring-2 focus:ring-accent-cobaltGlow focus:ring-offset-0
          focus:outline-none
          checked:bg-accent-cobalt checked:border-accent-cobalt
          indeterminate:bg-accent-cobalt indeterminate:border-accent-cobalt
          disabled:opacity-50 disabled:cursor-not-allowed
          cursor-pointer
          transition-all duration-150
          ${className}
        `}
        {...props}
      />
    );
  }
);

CheckboxComponent.displayName = 'Checkbox';

export const Checkbox = memo(CheckboxComponent);
