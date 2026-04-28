import { ReactNode } from 'react';
import { Sidebar, MenuItem } from '../organisms/Sidebar';
import { Header, Breadcrumb, UserData } from '../organisms/Header';

export interface MainLayoutProps {
  sidebar: {
    isCollapsed: boolean;
    isMobileOpen: boolean;
    onToggle: () => void;
    onMobileClose: () => void;
    menuItems: MenuItem[];
  };
  header: {
    breadcrumbs: Breadcrumb[];
    user: UserData | null;
    onLogout: () => void;
    onMenuClick: () => void;
  };
  children: ReactNode;
}

export function MainLayout({ sidebar, header, children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-page-bg">
      {/* Desktop Sidebar - Hidden on mobile */}
      <div className="hidden lg:block">
        <Sidebar
          isCollapsed={sidebar.isCollapsed}
          isMobileOpen={false}
          onToggle={sidebar.onToggle}
          onMobileClose={sidebar.onMobileClose}
          menuItems={sidebar.menuItems}
        />
      </div>

      {/* Mobile Sidebar */}
      <div className="lg:hidden">
        <Sidebar
          isCollapsed={false}
          isMobileOpen={sidebar.isMobileOpen}
          onToggle={sidebar.onToggle}
          onMobileClose={sidebar.onMobileClose}
          menuItems={sidebar.menuItems}
        />
      </div>

      {/* Main Content Area */}
      <div
        className="min-h-screen flex flex-col transition-all duration-300 ease-out-expo"
        style={{ marginLeft: '0' }}
      >
        <Header
          breadcrumbs={header.breadcrumbs}
          user={header.user}
          onLogout={header.onLogout}
          onMenuClick={header.onMenuClick}
          showMenuButton={true}
        />

        <main className="flex-1 p-4 sm:p-6 overflow-auto w-full">
          <div className="w-full max-w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
