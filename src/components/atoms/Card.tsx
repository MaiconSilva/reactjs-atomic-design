import { ReactNode, memo } from 'react';
import { LucideIcon } from 'lucide-react';
import { Icon } from './Icon';

export interface CardProps {
  children: ReactNode;
  className?: string;
  icon?: LucideIcon;
  iconColor?: 'brand' | 'success' | 'warning' | 'danger' | 'info';
}

const iconColorClasses = {
  brand: 'bg-brand-slate/20 text-brand-slate',
  success: 'bg-status-success/10 text-status-success',
  warning: 'bg-status-warning/10 text-status-warning',
  danger: 'bg-status-danger/10 text-status-danger',
  info: 'bg-brand-sky/30 text-brand-dark',
};

export const Card = memo(function Card({
  children,
  className = '',
  icon,
  iconColor = 'brand',
}: CardProps) {
  return (
    <div
      className={`
        bg-brand-white rounded-xl p-5
        shadow-sm shadow-brand-dark/10
        border border-brand-slate/50
        ${className}
      `}
    >
      {icon ? (
        <div className="flex items-start justify-between">
          <div className="flex-1">{children}</div>
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${iconColorClasses[iconColor]}`}
          >
            <Icon icon={icon} size="md" />
          </div>
        </div>
      ) : (
        children
      )}
    </div>
  );
});
