import { SidebarInset } from '@/components/ui/sidebar';
import { MainSidebar } from './main-sidebar';

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <MainSidebar />
      <SidebarInset>
        <div className="min-h-screen w-full bg-background/80">
          {children}
        </div>
      </SidebarInset>
    </div>
  );
}
