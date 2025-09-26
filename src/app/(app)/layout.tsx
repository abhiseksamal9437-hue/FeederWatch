'use client';

import { AppSidebar } from '@/components/app-sidebar';
import { EventProvider } from '@/context/event-context';
import { ThemeProvider } from '@/components/theme-provider';

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <EventProvider>
        <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
          <aside className="hidden border-r bg-card md:block">
            <AppSidebar />
          </aside>
          <div className="flex flex-col">{children}</div>
        </div>
      </EventProvider>
    </ThemeProvider>
  );
}
