import { ButtonHTMLAttributes, memo } from 'react';
import { LucideIcon } from 'lucide-react';
import { Icon } from './Icon';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  variant?: 'default' | 'primary' | 'danger' | 'ghost';
  size?: 'sm' | 'md';
  title?: string;
}

const variantClasses = {
  default: 'text-text-muted hover:text-text-primary hover:bg-brand-slate/20',
  primary: 'text-brand-slate hover:text-brand-steel hover:bg-brand-slate/20',
  danger: 'text-status-danger hover:text-status-danger hover:bg-status-danger/10',
  ghost: 'text-text-muted hover:text-text-primary hover:bg-brand-slate/20',
};

const sizeClasses = {
  sm: 'p-1',
  md: 'p-1.5',
};

export const IconButton = memo(function IconButton({
  icon,
  variant = 'default',
  size = 'md',
  className = '',
  title,
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      title={title}
      className={`
        rounded-lg
        transition-all duration-150
        focus:outline-none focus:ring-2 focus:ring-brand-slate/30
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
      {...props}
    >
      <Icon icon={icon} size="sm" />
    </button>
  );
});
