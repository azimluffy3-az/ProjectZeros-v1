
'use client';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { ClipboardList, Users, Megaphone } from 'lucide-react';

const navItems = [
  { href: '/operator/submissions', label: 'Submissions', icon: ClipboardList },
  { href: '/operator/users', label: 'Users', icon: Users },
  { href: '/operator/announcements', label: 'Announcements', icon: Megaphone },
];

export default function OperatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} userRole="Operator">
      {children}
    </DashboardLayout>
  );
}
