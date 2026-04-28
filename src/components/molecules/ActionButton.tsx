import { LucideIcon } from 'lucide-react';
import { Button, ButtonProps } from '../atoms/Button';
import { Icon } from '../atoms/Icon';

export interface ActionButtonProps extends ButtonProps {
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  children: React.ReactNode;
}

export function ActionButton({
  icon,
  iconPosition = 'left',
  children,
  className = '',
  ...props
}: ActionButtonProps) {
  return (
    <Button className={`flex items-center gap-2 ${className}`} {...props}>
      {icon && iconPosition === 'left' && <Icon icon={icon} size="sm" />}
      {children}
      {icon && iconPosition === 'right' && <Icon icon={icon} size="sm" />}
    </Button>
  );
}
