import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';
import { Icon } from '../atoms/Icon';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  actions?: ReactNode;
}

export function PageHeader({ title, subtitle, icon, actions }: PageHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-brand-dark to-brand-slate rounded-2xl p-6 mb-6 shadow-lg shadow-brand-dark/20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {icon && (
            <div className="w-12 h-12 rounded-xl bg-brand-white/10 flex items-center justify-center">
              <Icon icon={icon} size="lg" className="text-brand-white" />
            </div>
          )}
          <div>
            <h1 className="font-display text-2xl font-semibold text-brand-white">
              {title}
            </h1>
            {subtitle && (
              <p className="text-brand-white/70 mt-1">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {actions && (
          <div className="flex items-center gap-3">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
