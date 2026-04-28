import { ReactNode } from 'react';

export interface AuthLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-page-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-elevation-3 border border-structure-border p-8">
          {(title || subtitle) && (
            <div className="mb-8 text-center">
              {title && (
                <h1 className="font-display text-2xl font-semibold text-ink">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="text-sm text-ink-muted mt-2">
                  {subtitle}
                </p>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
