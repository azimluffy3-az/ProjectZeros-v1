'use client';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { LayoutDashboard, Users, Megaphone, Settings } from 'lucide-react';

const navItems = [
  { href: '/operator/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/operator/users', label: 'Users', icon: Users },
  { href: '/operator/announcements', label: 'Announcements', icon: Megaphone, badge: true },
  { href: '/operator/settings', label: 'Settings', icon: Settings },
];

export default function OperatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} userRole="Operator">
      {children}
    </DashboardLayout>
  );
}
