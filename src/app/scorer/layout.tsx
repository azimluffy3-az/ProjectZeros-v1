'use client';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { LayoutDashboard, ClipboardCheck, Settings } from 'lucide-react';

const navItems = [
  { href: '/scorer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/scorer/queue', label: 'Scoring Queue', icon: ClipboardCheck },
  { href: '/scorer/settings', label: 'Settings', icon: Settings },
];

export default function ScorerLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} userRole="Scorer">
      {children}
    </DashboardLayout>
  );
}
