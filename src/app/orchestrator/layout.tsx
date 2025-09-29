'use client';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { LayoutDashboard, BrainCircuit, ListChecks } from 'lucide-react';

const navItems = [
  { href: '/orchestrator/dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

export default function OrchestratorLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} userRole="Orchestrator">
      {children}
    </DashboardLayout>
  );
}
