import {
  LayoutDashboard,
  Users,
  Atom,
} from 'lucide-react';

export interface MenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
}

export const MENU_ITEMS: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { id: 'clientes', label: 'Clients', icon: Users, path: '/clientes' },
  { id: 'atomos', label: 'Atoms', icon: Atom, path: '/atomos' },
];
