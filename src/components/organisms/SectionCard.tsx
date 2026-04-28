import { ReactNode } from 'react';
import { CardHeader } from '../molecules/CardHeader';

export interface SectionCardProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  animated?: boolean;
}

export function SectionCard({ 
  children, 
  title, 
  subtitle,
  className = '',
  animated = true 
}: SectionCardProps) {
  return (
    <section
      className={`
        bg-white rounded-xl
        shadow-elevation-1
        border border-structure-border
        overflow-hidden
        ${animated ? 'animate-slide-up' : ''}
        ${className}
      `}
    >
      {(title || subtitle) && (
        <div className="px-6 py-4 border-b border-structure-divider">
          <CardHeader title={title || ''} subtitle={subtitle} />
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </section>
  );
}
