import { createBrowserRouter, Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MainLayout } from '../components/templates/MainLayout';
import { MenuItem } from '../components/organisms/Sidebar';
import { Breadcrumb } from '../components/organisms/Header';
import { useState, useMemo, useCallback, lazy, Suspense } from 'react';
import { MENU_ITEMS } from '../lib/constants';
import { LoadingSpinner } from '../components/atoms/LoadingSpinner';

// Lazy loaded pages
const Login = lazy(() => import('../pages/Login').then(m => ({ default: m.Login })));
const ForgotPassword = lazy(() => import('../pages/ForgotPassword').then(m => ({ default: m.ForgotPassword })));
const Dashboard = lazy(() => import('../pages/Dashboard').then(m => ({ default: m.Dashboard })));
const CustomerList = lazy(() => import('../pages/CustomerList').then(m => ({ default: m.default })));
const CustomerForm = lazy(() => import('../pages/CustomerForm').then(m => ({ default: m.CustomerForm })));
const AtomsCatalog = lazy(() => import('../pages/AtomsCatalog').then(m => ({ default: m.AtomsCatalog })));

function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Verifying authentication..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

function PublicRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Verifying authentication..." />;
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

function LayoutWrapper() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const getCurrentPageTitle = useCallback(() => {
    const currentItem = MENU_ITEMS.find((item) => item.path === location.pathname);
    return currentItem?.label || 'ReactJS Atomic Design';
  }, [location.pathname]);

  const getBreadcrumbs = useCallback((): Breadcrumb[] => {
    const paths = location.pathname.split('/').filter(Boolean);
    if (paths.length === 0) return [{ label: 'Dashboard', path: '/' }];

    return [
      { label: 'Dashboard', path: '/' },
      { label: getCurrentPageTitle(), path: location.pathname },
    ];
  }, [location.pathname, getCurrentPageTitle]);

  const menuItems = useMemo<MenuItem[]>(() => 
    MENU_ITEMS.map((item) => ({
      id: item.id,
      label: item.label,
      icon: item.icon,
      path: item.path,
    })), 
  []);

  const handleToggle = useCallback(() => {
    setIsCollapsed((prev) => !prev);
  }, []);

  const handleMobileOpen = useCallback(() => {
    setIsMobileOpen(true);
  }, []);

  const handleMobileClose = useCallback(() => {
    setIsMobileOpen(false);
  }, []);

  const breadcrumbs = useMemo(() => getBreadcrumbs(), [getBreadcrumbs]);
  const userData = useMemo(() => user ? { name: user.name, email: user.email } : null, [user]);

  return (
    <MainLayout
      sidebar={{
        isCollapsed,
        isMobileOpen,
        onToggle: handleToggle,
        onMobileClose: handleMobileClose,
        menuItems,
      }}
      header={{
        breadcrumbs,
        user: userData,
        onLogout: logout,
        onMenuClick: handleMobileOpen,
      }}
    >
      <Suspense fallback={<LoadingSpinner text="Loading page..." />}>
        <Outlet />
      </Suspense>
    </MainLayout>
  );
}

export const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      {
        path: '/login',
        element: (
          <Suspense fallback={<LoadingSpinner fullScreen text="Loading..." />}>
            <Login />
          </Suspense>
        ),
      },
      {
        path: '/forgot-password',
        element: (
          <Suspense fallback={<LoadingSpinner fullScreen text="Loading..." />}>
            <ForgotPassword />
          </Suspense>
        ),
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <LayoutWrapper />,
        children: [
          {
            path: '/',
            element: <Dashboard />,
          },
          {
            path: '/clientes',
            element: <CustomerList />,
          },
          {
            path: '/clientes/novo',
            element: <CustomerForm />,
          },
          {
            path: '/atomos',
            element: <AtomsCatalog />,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
