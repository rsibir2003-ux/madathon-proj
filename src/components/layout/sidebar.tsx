'use client';

import { Icons } from '@/components/icons';
import {
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarGroupLabel
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  CloudSunRain,
  Tractor,
  Bus,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const dashboardNavItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Main Dashboard' },
  { href: '/monsoon', icon: CloudSunRain, label: 'Monsoon & Disaster' },
  { href: '/agri', icon: Tractor, label: 'Agriculture & Fisheries' },
  { href: '/transport', icon: Bus, label: 'Transport & Accidents' },
];


export function AppSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Icons.logo className="h-8 w-8 text-primary" />
          <span className="text-lg font-semibold text-primary">KGIP</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
            <SidebarGroupLabel>Dashboards</SidebarGroupLabel>
          <SidebarMenu>
            {dashboardNavItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                  as={Link}
                  href={item.href}
                >
                  <>
                    <item.icon />
                    <span>{item.label}</span>
                  </>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </>
  );
}
