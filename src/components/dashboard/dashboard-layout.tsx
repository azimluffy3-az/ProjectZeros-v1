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
import { announcements } from '@/lib/data';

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

  useEffect(() => {
    const lastVisited = localStorage.getItem('lastVisitedAnnouncements');
    if (lastVisited) {
      const latestAnnouncement = announcements.reduce((latest, current) => {
        return new Date(current.createdAt) > new Date(latest.createdAt) ? current : latest;
      });
      if (new Date(latestAnnouncement.createdAt) > new Date(lastVisited)) {
        setHasNewAnnouncement(true);
      }
    } else {
      // If never visited, all announcements are new
      if (announcements.length > 0) {
        setHasNewAnnouncement(true);
      }
    }
  }, []);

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
