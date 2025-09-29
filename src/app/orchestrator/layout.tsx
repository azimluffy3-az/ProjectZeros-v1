'use client';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { LayoutDashboard, Users } from 'lucide-react';

const navItems = [
  { href: '/orchestrator/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/orchestrator/users', label: 'Users', icon: Users },
];

export default function OrchestratorLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} userRole="Orchestrator">
      {children}
    </DashboardLayout>
  );
}
