import {
  LayoutDashboard,
  Users2,
  Boxes,
  Bookmark,
  Store,
  Ticket,
  Grid
 
} from 'lucide-react';

export interface MenuItem {
  icon: any; // ou LucideIcon si besoin strict
  label: string;
  path: string;
  badgeCount?: number,
  showBadge?: boolean
}

export default function useNavigation(role?: 'prestataire' | 'admin') {
  const adminMenuItems: MenuItem[] = [
    { icon: LayoutDashboard, label: 'Tableau de bord', path: '/admin/dashboard' },
    { icon: Users2, label: 'Tous les utilisateurs', path: '/admin/users' },
    { icon: Store, label: 'Tous les partenaires', path: '/admin/prestataires' },
    { icon: Bookmark, label: 'Tickets', path: '/admin/tickets' },
    { icon: Grid, label: 'Catégories', path: '/admin/categories' },

  ];

  const prestataireMenuItems = [
    { icon: LayoutDashboard, label: 'Tableau de bord', path: '/prestataire/dashboard' },
    { icon: Boxes, label: 'Nos services', path: '/prestataire/services' },
    { icon: Ticket, label: 'Tickets', path: '/prestataire/tickets' },
  ]

  const getMenuItems = (): MenuItem[] => {
    if (role ==='admin') return adminMenuItems;
    return prestataireMenuItems;
  };

  return {
    menuItems: getMenuItems(),
  };
}
