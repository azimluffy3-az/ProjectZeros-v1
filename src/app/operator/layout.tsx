'use client';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { LayoutDashboard } from 'lucide-react';

const navItems = [
  { href: '/operator/dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

export default function OperatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} userRole="Operator">
      {children}
    </DashboardLayout>
  );
}
