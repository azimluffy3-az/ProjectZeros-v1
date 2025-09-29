'use client';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { LayoutDashboard, ListTodo } from 'lucide-react';

const navItems = [
  { href: '/apprentice/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/apprentice/tasks', label: 'My Tasks', icon: ListTodo },
];

export default function ApprenticeLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} userRole="Apprentice">
      {children}
    </DashboardLayout>
  );
}
