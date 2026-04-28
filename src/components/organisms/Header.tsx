import { Bell, User, ChevronRight, LogOut, ChevronDown, Settings, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useRef, useEffect, memo } from 'react';
import { Icon } from '../atoms/Icon';

export interface Breadcrumb {
  label: string;
  path: string;
}

export interface UserData {
  name: string;
  email: string;
}

export interface HeaderProps {
  breadcrumbs: Breadcrumb[];
  user: UserData | null;
  onLogout: () => void;
  onMenuClick?: () => void;
  showMenuButton?: boolean;
}

// Get initials from user name
const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
};

// Animated notification bell with pulse effect
const NotificationBell = memo(function NotificationBell() {
  return (
    <button className="relative p-2.5 text-text-secondary hover:text-text-primary hover:bg-brand-slate/30 rounded-xl transition-all duration-200 group">
      <Icon icon={Bell} size="sm" className="transition-transform duration-200 group-hover:scale-110" />
      <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-status-danger rounded-full ring-2 ring-brand-white animate-pulse" />
    </button>
  );
});

// User avatar with initials
const UserAvatar = memo(function UserAvatar({ name }: { name: string }) {
  const initials = getInitials(name);

  return (
    <div className="w-9 h-9 bg-gradient-to-br from-brand-slate to-brand-steel text-brand-white font-semibold text-sm rounded-xl flex items-center justify-center shadow-sm">
      {initials}
    </div>
  );
});

// Breadcrumb navigation with improved styling
const BreadcrumbNav = memo(function BreadcrumbNav({ breadcrumbs }: { breadcrumbs: Breadcrumb[] }) {
  return (
    <nav className="flex items-center">
      {breadcrumbs.map((crumb, index) => (
        <span key={crumb.path} className="flex items-center">
          {index > 0 && (
            <Icon icon={ChevronRight} size="sm" className="text-brand-steel mx-2" />
          )}
          {index === breadcrumbs.length - 1 ? (
            <span className="font-semibold text-text-primary text-sm bg-brand-slate/40 px-3 py-1.5 rounded-lg">
              {crumb.label}
            </span>
          ) : (
            <Link
              to={crumb.path}
              className="text-text-secondary hover:text-text-primary hover:bg-brand-slate/20 px-2 py-1 rounded-lg transition-all duration-150 text-sm"
            >
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
});

// User dropdown menu
const UserDropdown = memo(function UserDropdown({
  user,
  isOpen,
  onToggle,
  onLogout,
}: {
  user: UserData;
  isOpen: boolean;
  onToggle: () => void;
  onLogout: () => void;
}) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onToggle();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, onToggle]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={onToggle}
        className="flex items-center gap-3 p-1.5 pr-4 text-text-secondary hover:text-text-primary hover:bg-brand-slate/30 rounded-xl transition-all duration-200 group"
      >
        <UserAvatar name={user.name} />
        <div className="hidden sm:block text-left">
          <p className="text-sm font-semibold text-text-primary">{user.name}</p>
          <p className="text-xs text-text-muted">{user.email}</p>
        </div>
        <Icon
          icon={ChevronDown}
          size="sm"
          className={`text-text-muted transition-transform duration-200 group-hover:text-text-secondary ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-3 w-56 bg-brand-white/95 backdrop-blur-sm border border-brand-slate rounded-2xl shadow-xl shadow-brand-dark/20 py-2 z-50 animate-scale-in">
          <div className="px-4 py-3 border-b border-brand-slate/50">
            <p className="text-sm font-semibold text-text-primary">{user.name}</p>
            <p className="text-xs text-text-muted truncate">{user.email}</p>
          </div>

          <div className="py-1">
            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-text-secondary hover:text-text-primary hover:bg-brand-slate/30 transition-colors duration-150">
              <Icon icon={User} size="sm" className="text-brand-steel" />
              <span>My Profile</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-text-secondary hover:text-text-primary hover:bg-brand-slate/30 transition-colors duration-150">
              <Icon icon={Settings} size="sm" className="text-brand-steel" />
              <span>Settings</span>
            </button>
          </div>

          <div className="border-t border-brand-slate/50 pt-1 mt-1">
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-status-danger hover:bg-status-danger/10 transition-colors duration-150"
            >
              <Icon icon={LogOut} size="sm" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
});

// Mobile menu button
const MobileMenuButton = memo(function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="lg:hidden p-2.5 text-text-secondary hover:text-text-primary hover:bg-brand-slate/30 rounded-xl transition-all duration-200 mr-2"
      aria-label="Open menu"
    >
      <Icon icon={Menu} size="md" />
    </button>
  );
});

export function Header({ breadcrumbs, user, onLogout, onMenuClick, showMenuButton }: HeaderProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <header className="min-h-[72px] bg-brand-white/90 backdrop-blur-md border-b border-brand-slate/50 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-20 shadow-sm shadow-brand-dark/10">
      <div className="flex items-center">
        {showMenuButton && onMenuClick && (
          <MobileMenuButton onClick={onMenuClick} />
        )}
        <div className="hidden sm:block">
          <BreadcrumbNav breadcrumbs={breadcrumbs} />
        </div>
        {/* Mobile: Show only current page title */}
        <div className="sm:hidden">
          {breadcrumbs.length > 0 && (
            <span className="font-semibold text-text-primary text-sm bg-brand-slate/40 px-3 py-1.5 rounded-lg">
              {breadcrumbs[breadcrumbs.length - 1]?.label}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <NotificationBell />

        <div className="w-px h-8 bg-brand-sky mx-2 hidden sm:block" />

        {user && (
          <UserDropdown
            user={user}
            isOpen={isDropdownOpen}
            onToggle={() => setIsDropdownOpen(!isDropdownOpen)}
            onLogout={onLogout}
          />
        )}
      </div>
    </header>
  );
}
