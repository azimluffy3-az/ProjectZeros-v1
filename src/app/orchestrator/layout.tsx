'use client';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { LayoutDashboard, Users, Megaphone, MessageSquare, UserCheck, ClipboardList, BrainCircuit } from 'lucide-react';

const navItems = [
  { href: '/orchestrator/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/orchestrator/users', label: 'Users', icon: Users },
  { href: '/orchestrator/onboarding', label: 'Onboarding', icon: UserCheck },
  { href: '/orchestrator/submissions', label: 'Submissions', icon: ClipboardList },
  { href: '/orchestrator/analysis', label: 'Analysis', icon: BrainCircuit },
  { href: '/orchestrator/announcements', label: 'Announcements', icon: Megaphone },
  { href: '/orchestrator/discussion', label: 'Discussion', icon: MessageSquare },
];

export default function OrchestratorLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} userRole="Orchestrator">
      {children}
    </DashboardLayout>
  );
}
