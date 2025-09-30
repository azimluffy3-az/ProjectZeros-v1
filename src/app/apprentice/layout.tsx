'use client';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { ListTodo, Megaphone, MessageSquare, Settings } from 'lucide-react';

const navItems = [
  { href: '/apprentice/dashboard', label: 'My Tasks', icon: ListTodo },
  { href: '/apprentice/announcements', label: 'Announcements', icon: Megaphone, badge: true },
  { href: '/apprentice/discussion', label: 'Discussion', icon: MessageSquare },
  { href: '/apprentice/settings', label: 'Settings', icon: Settings },
];

export default function ApprenticeLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} userRole="Apprentice">
      {children}
    </DashboardLayout>
  );
}
