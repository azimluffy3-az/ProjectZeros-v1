'use client';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { ListTodo } from 'lucide-react';

const navItems = [
  { href: '/apprentice/dashboard', label: 'My Tasks', icon: ListTodo },
];

export default function ApprenticeLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} userRole="Apprentice">
      {children}
    </DashboardLayout>
  );
}
