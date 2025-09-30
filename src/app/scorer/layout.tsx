'use client';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { LayoutDashboard } from 'lucide-react';

const navItems = [
  { href: '/scorer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

export default function ScorerLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} userRole="Scorer">
      {children}
    </DashboardLayout>
  );
}
