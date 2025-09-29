'use client';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { LayoutDashboard, Users } from 'lucide-react';

const navItems = [
  { href: '/operator/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/operator/users', label: 'Users', icon: Users },
];

export default function OperatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} userRole="Operator">
      {children}
    </DashboardLayout>
  );
}
