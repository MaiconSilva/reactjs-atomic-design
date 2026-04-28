import { ReactNode, memo } from 'react';

interface LabelProps {
  children: ReactNode;
  htmlFor?: string;
  className?: string;
  required?: boolean;
}

export const Label = memo(function Label({ children, htmlFor, className = '', required }: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-xs font-semibold text-text-muted mb-1.5 tracking-wide uppercase ${className}`}
    >
      {children}
      {required && <span className="text-status-danger ml-1">*</span>}
    </label>
  );
});
