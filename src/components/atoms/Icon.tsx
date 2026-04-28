import { LucideIcon } from 'lucide-react';
import { ComponentType, memo } from 'react';

type IconType = LucideIcon | ComponentType<{ className?: string }>;

export interface IconProps {
  icon: IconType;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  xs: 'w-3 h-3',
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

function isLucideIcon(icon: IconType): icon is LucideIcon {
  return typeof icon === 'function' && '$$typeof' in icon;
}

export const Icon = memo(function Icon({ icon: IconComponent, size = 'sm', className = '' }: IconProps) {
  const sizeClass = sizeMap[size];

  if (isLucideIcon(IconComponent)) {
    return <IconComponent className={`${sizeClass} ${className}`} strokeWidth={2} />;
  }

  return <IconComponent className={`${sizeClass} ${className}`} />;
});
