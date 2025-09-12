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
  AlertTriangle,
  BarChart,
  Database,
  Dna,
  FileText,
  Fish,
  FlaskConical,
  LayoutDashboard,
  Waves,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const coreNavItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/monitoring', icon: AlertTriangle, label: 'Real-Time Monitoring' },
];

const dataNavItems = [
    { href: '/data-management', icon: Database, label: 'Data Management' },
    { href: '/analysis', icon: BarChart, label: 'Correlation Analysis' },
    { href: '/reports', icon: FileText, label: 'Report Generation' },
];

const biologyNavItems = [
  { href: '/taxonomy', icon: Fish, label: 'Taxonomy' },
  { href: '/otoliths', icon: FlaskConical, label: 'Otoliths' },
  { href: '/edna', icon: Dna, label: 'eDNA' },
  { href: '/acoustic', icon: Waves, label: 'Acoustic' },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Icons.logo className="h-8 w-8 text-primary" />
          <span className="text-lg font-semibold text-primary">AquaInsight</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
            <SidebarGroupLabel>Core</SidebarGroupLabel>
          <SidebarMenu>
            {coreNavItems.map((item) => (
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
        <SidebarSeparator />
        <SidebarGroup>
        <SidebarGroupLabel>Data</SidebarGroupLabel>
          <SidebarMenu>
            {dataNavItems.map((item) => (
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
        <SidebarSeparator />
        <SidebarGroup>
        <SidebarGroupLabel>Biology</SidebarGroupLabel>
          <SidebarMenu>
            {biologyNavItems.map((item) => (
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
