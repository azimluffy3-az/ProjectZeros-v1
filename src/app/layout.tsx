
'use client';

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { DataProvider, useData } from '@/hooks/use-data';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

function AppContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isDashboard, setIsDashboard] = useState(false);
  const { isInitialized } = useData();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    const dashboardRoutes = ['/orchestrator', '/operator', '/scorer', '/apprentice'];
    setIsDashboard(dashboardRoutes.some(route => pathname.startsWith(route)));
  }, [pathname]);

  if (isClient && !isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading application data...</p>
      </div>
    );
  }

  return <>{children}</>;
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
       <head>
        <title>Zeros Journey</title>
        <meta name="description" content="A modular solution that structures and automates the entire ZEROS program." />
      </head>
      <body className={`${inter.variable} font-body antialiased`}>
        <DataProvider>
          <AppContent>
            {children}
          </AppContent>
          <Toaster />
        </DataProvider>
      </body>
    </html>
  );
}
