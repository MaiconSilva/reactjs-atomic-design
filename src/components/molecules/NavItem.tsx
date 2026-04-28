import { NavLink } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';
import { Icon } from '../atoms/Icon';
import { ComponentType, memo, useCallback } from 'react';

/**
 * Simple utility for conditional class names
 */
const classNames = (...classes: (string | boolean | undefined | null)[]) => {
  return classes.filter(Boolean).join(' ');
};

export interface NavItemProps {
  to: string;
  icon: LucideIcon | ComponentType<{ className?: string }>;
  label: string;
  isCollapsed?: boolean;
  /** Optional badge count to display */
  badge?: number;
  /** Whether the item is disabled */
  disabled?: boolean;
  /** Tab index for keyboard navigation */
  tabIndex?: number;
  /** Callback when item is clicked */
  onClick?: () => void;
}

/**
 * Individual navigation item with active state, badges, and tooltip support
 */
export const NavItem = memo(function NavItem({
  to,
  icon,
  label,
  isCollapsed = false,
  badge,
  disabled = false,
  tabIndex = 0,
  onClick,
}: NavItemProps) {
  const renderContent = useCallback(
    (isActive: boolean) => {
      const showBadge = badge !== undefined && badge > 0;
      const badgeText = badge && badge > 99 ? '99+' : badge;

      return (
        <>
          {/* Active indicator */}
          <span
            className={classNames(
              'absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6',
              'bg-gradient-to-b from-brand-slate to-brand-sky',
              'rounded-r-full transition-all duration-200 ease-out-expo',
              isActive ? 'opacity-100' : 'opacity-0'
            )}
          />

          {/* Icon with hover effect */}
          <div
            className={classNames(
              'relative flex items-center justify-center',
              'w-8 h-8 rounded-md transition-all duration-200',
              isActive
                ? 'bg-brand-white/10'
                : 'bg-transparent group-hover:bg-brand-white/5'
            )}
          >
            <Icon
              icon={icon}
              size="sm"
              className={classNames(
                'transition-colors duration-200',
                isActive
                  ? 'text-brand-white'
                  : 'text-brand-white/70 group-hover:text-brand-white'
              )}
            />

            {/* Badge for collapsed state */}
            {isCollapsed && showBadge && (
              <span
                className={classNames(
                  'absolute -top-1 -right-1',
                  'min-w-[18px] h-[18px] px-1',
                  'flex items-center justify-center',
                  'bg-brand-slate text-brand-white',
                  'text-[10px] font-bold',
                  'rounded-full shadow-lg shadow-brand-dark/30',
                  'animate-scale-in'
                )}
              >
                {badgeText}
              </span>
            )}
          </div>

          {/* Label with badge for expanded state */}
          {!isCollapsed && (
            <span className="flex-1 flex items-center gap-2">
              <span className="font-medium text-sm truncate">{label}</span>
              {showBadge && (
                <span
                  className={classNames(
                    'ml-auto shrink-0',
                    'min-w-[20px] h-5 px-1.5',
                    'flex items-center justify-center',
                    'bg-brand-slate/30 text-brand-slate',
                    'text-xs font-semibold',
                    'rounded-full'
                  )}
                >
                  {badgeText}
                </span>
              )}
            </span>
          )}
        </>
      );
    },
    [icon, label, isCollapsed, badge]
  );

  return (
    <NavLink
      to={to}
      onClick={onClick}
      tabIndex={disabled ? -1 : tabIndex}
      aria-disabled={disabled}
      className={classNames(
        'flex items-center gap-3 px-3 py-2',
        'rounded-lg transition-all duration-200 ease-out-expo',
        'group relative overflow-hidden',
        'focus:outline-none focus:ring-2 focus:ring-brand-slate/30',
        disabled
          ? 'opacity-50 cursor-not-allowed'
          : 'hover:bg-brand-steel/30 cursor-pointer'
      )}
    >
      {({ isActive }) => {
        const linkClasses = classNames(
          'flex items-center w-full',
          isCollapsed ? 'justify-center' : 'justify-start gap-3',
          isActive
            ? 'bg-brand-dark text-brand-white shadow-sm shadow-black/10'
            : 'text-brand-white/70 hover:text-brand-white'
        );

        return (
          <div className={linkClasses}>{renderContent(isActive)}</div>
        );
      }}
    </NavLink>
  );
});

export default NavItem;
