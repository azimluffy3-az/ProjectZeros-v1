
'use client';

import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
  SidebarFooter,
  SidebarInset,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { LogOut } from 'lucide-react';
import { Header } from '@/components/dashboard/header';
import { Logo } from '../logo';
import { useEffect, useState } from 'react';
import { useData } from '@/hooks/use-data';

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: boolean;
}
interface DashboardLayoutProps {
  children: React.ReactNode;
  navItems: NavItem[];
  userRole: string;
}

export function DashboardLayout({ children, navItems, userRole }: DashboardLayoutProps) {
  const pathname = usePathname();
  const [hasNewAnnouncement, setHasNewAnnouncement] = useState(false);
  const { data, isInitialized } = useData();
  const { announcements } = data;
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient || !isInitialized) return;

    if (userRole !== 'Apprentice' || announcements.length === 0) return;

    const lastVisited = localStorage.getItem('lastVisitedAnnouncements');
    if (!lastVisited) {
      setHasNewAnnouncement(true);
      return;
    }

    const latestAnnouncementDate = announcements
      .map(a => new Date(a.createdAt))
      .reduce((latest, current) => (current > latest ? current : latest));
    
    if (latestAnnouncementDate > new Date(lastVisited)) {
      setHasNewAnnouncement(true);
    } else {
      setHasNewAnnouncement(false);
    }
    
    if (pathname === '/apprentice/announcements') {
        setHasNewAnnouncement(false);
    }

  }, [announcements, userRole, pathname, isClient, isInitialized]);
  
  if (!isClient || !isInitialized) {
    // Render a placeholder or loading state on the server and during initial client render
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent className="flex flex-col">
          <SidebarHeader>
            <Logo />
          </SidebarHeader>
          <div className="flex-1">
             <SidebarGroup>
                <SidebarGroupLabel>Zeros</SidebarGroupLabel>
                <SidebarMenu>
                  {navItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <Link href={item.href}>
                        <SidebarMenuButton isActive={pathname === item.href} tooltip={item.label}>
                          <item.icon />
                          {item.label}
                          {item.badge && hasNewAnnouncement && <SidebarMenuBadge />}
                        </SidebarMenuButton>
                      </Link>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
             </SidebarGroup>
          </div>
          <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                    <Link href="/login">
                        <SidebarMenuButton>
                            <LogOut />
                            Logout
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="flex h-full flex-col">
            <Header />
            <main className="flex-1 overflow-y-auto p-4 md:p-8">{children}</main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
