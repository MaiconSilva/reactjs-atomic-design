import { forwardRef, InputHTMLAttributes } from 'react';
import { Lock } from 'lucide-react';

export type ReadOnlyBaseProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'readOnly'>;

export const ReadOnlyBase = forwardRef<HTMLInputElement, ReadOnlyBaseProps>(
  ({ className = '', value, ...props }, ref) => {
    return (
      <div className={`relative ${className}`}>
        <input
          ref={ref}
          readOnly
          value={value}
          className="
            w-full h-11 px-3.5 pr-10
            bg-surface-sunken
            border border-structure-border rounded-lg
            text-sm text-ink-muted font-mono
            outline-none cursor-not-allowed
          "
          {...props}
        />
        <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-subtle" />
      </div>
    );
  }
);

ReadOnlyBase.displayName = 'ReadOnlyBase';
