'use client';

import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  MessageSquare,
  Wind,
  LocateFixed,
  ShieldCheck,
  BookText,
  Feather,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';

const menuItems = [
  { href: '/chat', icon: <MessageSquare />, label: 'Chat' },
  { href: '/breathing-exercises', icon: <Wind />, label: 'Breathing' },
  { href: '/grounding-techniques', icon: <LocateFixed />, label: 'Grounding' },
  { href: '/safety-plan', icon: <ShieldCheck />, label: 'Safety Plan' },
  { href: '/resources', icon: <BookText />, label: 'Resources' },
];

export function MainSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="shrink-0" asChild>
            <Link href="/" aria-label="Home">
                <Feather className="size-5 text-primary" />
            </Link>
          </Button>
          <div className="flex flex-col">
            <h2 className="font-headline text-lg font-semibold tracking-tight">Tranquility Hub</h2>
          </div>
          <div className="grow" />
          <SidebarTrigger className="md:hidden" />
        </div>
      </SidebarHeader>

      <SidebarMenu>
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href}
              tooltip={item.label}
            >
              <Link href={item.href}>
                {item.icon}
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </Sidebar>
  );
}
