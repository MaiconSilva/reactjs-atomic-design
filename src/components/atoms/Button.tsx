import { ReactNode, ButtonHTMLAttributes, memo } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export const Button = memo(function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = `
    inline-flex items-center justify-center
    font-sans font-semibold
    rounded-lg
    transition-all duration-200 ease-out-expo
    focus:outline-none focus:ring-2 focus:ring-accent-cobaltGlow
    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none
    btn-press
  `;

  const sizes = {
    sm: 'px-3 py-1.5 text-sm gap-1.5',
    md: 'px-4 py-2.5 text-sm gap-2',
    lg: 'px-5 py-3 text-base gap-2.5',
  };

  const variants = {
    primary: `
      bg-brand-dark text-brand-white
      shadow-elevation-2 hover:shadow-elevation-3
      hover:bg-brand-darker
    `,
    secondary: `
      bg-brand-white text-text-primary
      border border-brand-slate
      shadow-elevation-1 hover:shadow-elevation-2
      hover:bg-brand-sky/30
    `,
    ghost: `
      bg-transparent text-text-muted
      hover:bg-brand-slate/20 hover:text-text-primary
    `,
  };

  return (
    <button
      className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});
