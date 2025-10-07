
'use client';

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { DataProvider } from '@/hooks/use-data';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const [isDashboard, setIsDashboard] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    const dashboardRoutes = ['/orchestrator', '/operator', '/scorer', '/apprentice'];
    setIsDashboard(dashboardRoutes.some(route => pathname.startsWith(route)));
  }, [pathname]);

  return (
    <html lang="en">
       <head>
        <title>Zeros Journey</title>
        <meta name="description" content="A modular solution that structures and automates the entire ZEROS program." />
      </head>
      <body className={`${inter.variable} font-body antialiased`}>
        <DataProvider>
          {children}
        </DataProvider>
        <Toaster />
      </body>
    </html>
  );
}
