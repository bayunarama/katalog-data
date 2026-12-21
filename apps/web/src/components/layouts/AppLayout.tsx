import { Outlet } from 'react-router-dom'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { Button } from '@/components/ui/button'
import AppSidebar from './AppSidebar'
import { useSidebarStore } from '@/stores/useSidebarStore'

function AppLayout() {
  const { open, setOpen } = useSidebarStore()
  return (
    <SidebarProvider open={open} onOpenChange={setOpen}
      style={
        {
          '--sidebar-width': '15rem',
          '--sidebar-width-icon': '3.5rem',
        } as React.CSSProperties
      }
    >
      <AppSidebar />
      <SidebarInset className="overflow-auto scrollbar-thin">
        {/* Mobile top bar — hidden on md+ */}
        <header className="flex md:hidden items-center gap-4 px-5 border-b border-border-primary bg-background-primary sticky top-0 z-10" style={{ minHeight: '56px' }}>
          <SidebarTrigger className="size-9 text-font-secondary hover:text-font-primary hover:bg-background-secondary" />
          <div className="flex items-center gap-2 flex-1">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-white shrink-0">
              <i className="ph ph-shield-chevron text-sm" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-semibold text-font-primary text-sm">Argus</span>
              <span className="text-label-sm text-font-secondary">Enterprise</span>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="shrink-0 text-font-secondary hover:text-font-primary hover:bg-background-secondary relative">
            <i className="ph ph-bell text-xl" />
          </Button>
        </header>
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  )
}

export default AppLayout
