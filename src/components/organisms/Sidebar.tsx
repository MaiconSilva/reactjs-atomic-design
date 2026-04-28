import { ChevronLeft, LucideIcon, Users, X } from 'lucide-react';
import { NavItem } from '../molecules/NavItem';
import { Icon } from '../atoms/Icon';
import {
  ComponentType,
  memo,
  useMemo,
  useCallback,
  KeyboardEvent,
  useState,
  useEffect,
} from 'react';

export interface MenuItem {
  id: string;
  label: string;
  icon: LucideIcon | ComponentType<{ className?: string }>;
  path: string;
  badge?: number;
  disabled?: boolean;
}

export interface SidebarProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onToggle: () => void;
  onMobileClose: () => void;
  menuItems: MenuItem[];
  /** Optional aria-label for the navigation region */
  ariaLabel?: string;
  /** Optional className for custom styling */
  className?: string;
}

/**
 * Logo component extracted for better reusability and memoization
 */
const Logo = memo(function Logo({ isCollapsed, isMobile }: { isCollapsed: boolean; isMobile?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-slate to-brand-dark flex items-center justify-center shadow-lg shadow-brand-dark/30">
        <Users className="w-6 h-6 text-brand-white" strokeWidth={1.5} />
      </div>
      {(isMobile || !isCollapsed) && (
        <span className="font-display font-bold text-lg text-brand-white tracking-tight">
          ReactJS Atomic
        </span>
      )}
    </div>
  );
});

/**
 * Simple utility for conditional class names
 */
const classNames = (...classes: (string | boolean | undefined | null)[]) => {
  return classes.filter(Boolean).join(' ');
};

/**
 * Collapse button with improved accessibility and animations
 */
const CollapseButton = memo(function CollapseButton({
  isCollapsed,
  onToggle,
}: {
  isCollapsed: boolean;
  onToggle: () => void;
}) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onToggle();
      }
    },
    [onToggle]
  );

  return (
    <button
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      className={classNames(
        'group w-full flex items-center justify-center p-2.5',
        'text-brand-white/70 hover:text-brand-white hover:bg-brand-steel/30',
        'rounded-lg transition-all duration-200 ease-out-expo',
        'focus:outline-none focus:ring-2 focus:ring-brand-slate/50',
        'active:scale-[0.98]'
      )}
      aria-label={isCollapsed ? 'Expand menu' : 'Collapse menu'}
      aria-expanded={!isCollapsed}
      title={isCollapsed ? 'Expand menu' : 'Collapse menu'}
    >
      <div
        className={classNames(
          'flex items-center gap-2 transition-all duration-300 ease-out-expo',
          isCollapsed && 'rotate-180'
        )}
      >
        <Icon icon={ChevronLeft} size="sm" className="transition-transform" />
      </div>
      {!isCollapsed && (
        <span className="ml-2 text-sm font-medium">Collapse</span>
      )}
    </button>
  );
});

/**
 * Navigation list with keyboard navigation support
 */
const NavigationList = memo(function NavigationList({
  menuItems,
  isCollapsed,
  isMobile,
  onItemClick,
}: {
  menuItems: MenuItem[];
  isCollapsed: boolean;
  isMobile?: boolean;
  onItemClick?: () => void;
}) {
  // Memoize rendered items to prevent unnecessary re-renders
  const renderedItems = useMemo(() => {
    return menuItems.map((item, index) => (
      <li key={item.id}>
        <NavItem
          to={item.path}
          icon={item.icon}
          label={item.label}
          isCollapsed={isMobile ? false : isCollapsed}
          badge={item.badge}
          disabled={item.disabled}
          tabIndex={index === 0 ? 0 : -1}
          onClick={onItemClick}
        />
      </li>
    ));
  }, [menuItems, isCollapsed, isMobile, onItemClick]);

  return (
    <ul className="space-y-1" role="menubar">
      {renderedItems}
    </ul>
  );
});

/**
 * Mobile Header with close button
 */
const MobileHeader = memo(function MobileHeader({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <div className="h-20 flex items-center justify-between px-6 border-b border-brand-steel/30">
      <Logo isCollapsed={false} isMobile={true} />
      <button
        onClick={onClose}
        className="p-2 text-brand-white/70 hover:text-brand-white hover:bg-brand-steel/30 rounded-lg transition-all duration-200"
        aria-label="Close menu"
      >
        <Icon icon={X} size="md" />
      </button>
    </div>
  );
});

/**
 * Main Sidebar component
 *
 * Features:
 * - Full memoization for performance
 * - Keyboard navigation support
 * - Screen reader accessibility
 * - Smooth animations with proper easing
 * - Gradient accents and subtle shadows
 * - Mobile responsive drawer
 */
export const Sidebar = memo(function Sidebar({
  isCollapsed,
  isMobileOpen,
  onToggle,
  onMobileClose,
  menuItems,
  ariaLabel = 'Main menu',
  className,
}: SidebarProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile on mount and window resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Trigger mount animation
  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  // Desktop sidebar classes
  const desktopSidebarClasses = useMemo(
    () =>
      classNames(
        'fixed left-0 top-0 h-full',
        'bg-gradient-to-b from-brand-dark to-brand-darker',
        'flex flex-col',
        'transition-all duration-300 ease-out-expo',
        'z-30',
        'shadow-2xl shadow-black/30',
        isCollapsed ? 'w-20' : 'w-[280px]',
        isMounted ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0',
        className
      ),
    [isCollapsed, isMounted, className]
  );

  // Mobile sidebar classes
  const mobileSidebarClasses = useMemo(
    () =>
      classNames(
        'fixed left-0 top-0 h-full w-[280px]',
        'bg-gradient-to-b from-brand-dark to-brand-darker',
        'flex flex-col',
        'transition-all duration-300 ease-out-expo',
        'z-50',
        'shadow-2xl shadow-black/30',
        isMobileOpen ? 'translate-x-0' : '-translate-x-full'
      ),
    [isMobileOpen]
  );

  // Memoize header classes
  const headerClasses = useMemo(
    () =>
      classNames(
        'h-20 flex items-center px-6',
        'border-b border-brand-steel/30',
        isCollapsed ? 'justify-center' : 'justify-start'
      ),
    [isCollapsed]
  );

  // Handle item click on mobile
  const handleItemClick = useCallback(() => {
    if (isMobile) {
      onMobileClose();
    }
  }, [isMobile, onMobileClose]);

  // Desktop Sidebar
  if (!isMobile) {
    return (
      <aside
        className={desktopSidebarClasses}
        aria-label={ariaLabel}
        role="navigation"
      >
        {/* Header with Logo */}
        <div className={headerClasses}>
          <Logo isCollapsed={isCollapsed} />
        </div>

        {/* Navigation Area */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 scrollbar-thin scrollbar-thumb-brand-steel/50 scrollbar-track-transparent">
          <NavigationList 
            menuItems={menuItems} 
            isCollapsed={isCollapsed} 
            isMobile={false}
          />
        </nav>

        {/* Footer with Collapse Button */}
        <div className="border-t border-brand-steel/30 p-3">
          <CollapseButton isCollapsed={isCollapsed} onToggle={onToggle} />
        </div>
      </aside>
    );
  }

  // Mobile Sidebar (Drawer)
  return (
    <>
      {/* Mobile Sidebar */}
      <aside
        className={mobileSidebarClasses}
        aria-label={ariaLabel}
        role="navigation"
      >
        <MobileHeader onClose={onMobileClose} />

        {/* Navigation Area */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 scrollbar-thin scrollbar-thumb-brand-steel/50 scrollbar-track-transparent">
          <NavigationList 
            menuItems={menuItems} 
            isCollapsed={false} 
            isMobile={true}
            onItemClick={handleItemClick}
          />
        </nav>
      </aside>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}
    </>
  );
});

export default Sidebar;
