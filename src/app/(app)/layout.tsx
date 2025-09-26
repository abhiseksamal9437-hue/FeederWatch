'use client';

import { AppSidebar } from '@/components/app-sidebar';
import { EventProvider } from '@/context/event-context';

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <EventProvider>
      <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
        <aside className="hidden border-r bg-card md:block">
          <AppSidebar />
        </aside>
        <div className="flex flex-col">{children}</div>
      </div>
    </EventProvider>
  );
}
