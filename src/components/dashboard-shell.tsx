'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarRail,
} from '@/components/ui/sidebar';
import { AppSidebar } from './layout/sidebar';
import { AppHeader } from './layout/header';
import { AiCopilot } from './layout/ai-copilot';

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar collapsible="icon">
          <AppSidebar />
          <SidebarRail />
        </Sidebar>
        <div className="flex flex-col flex-1">
          <AppHeader />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            {children}
          </main>
        </div>
        <div className="hidden lg:block w-[350px] border-l bg-sidebar text-sidebar-foreground">
          <AiCopilot />
        </div>
      </div>
    </SidebarProvider>
  );
}
