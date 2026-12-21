import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import type { IMenu } from '@/types/menu'
import { APP_MENU } from '@/config/menu/app.menu'
import { AGENT_MENU_GROUPS } from '@/config/menu/agent.menu'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useThemeStore } from '@/stores/useThemeStore'
import { useAuthStore } from '@/stores/useAuthStore'

function NavItems({ items }: { items: IMenu[] }) {
  const { pathname } = useLocation()

  return (
    <SidebarMenu className="gap-2">
      {items.map((menu) => {
        const isActive = menu.path === '/' ? pathname === '/' : pathname.startsWith(menu.path)
        return (
          <SidebarMenuItem key={menu.id}>
            <SidebarMenuButton
              asChild
              isActive={isActive}
              tooltip={menu.display}
              className={
                isActive
                  ? 'text-primary bg-primary/10 hover:bg-primary/15 hover:text-primary'
                  : 'text-font-secondary hover:text-font-primary hover:bg-background-secondary'
              }
            >
              <NavLink to={menu.path} end={menu.path === '/'}>
                <i className={`ph ph-${menu.icon}${isActive ? ' ph-fill' : ''} text-base`} />
                <span>{menu.display}</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )
      })}
    </SidebarMenu>
  )
}

export default function AppSidebar() {
  const { pathname } = useLocation()
  const { theme, setTheme } = useThemeStore()
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark')
  const { state, isMobile, toggleSidebar } = useSidebar()
  const isCollapsed = !isMobile && state === 'collapsed'
  const prevState = useRef(state)
  const { user, clearAuth } = useAuthStore()

  useEffect(() => {
    if (prevState.current === state) return
    prevState.current = state
    const t = setTimeout(() => window.dispatchEvent(new Event('resize')), 200)
    return () => clearTimeout(t)
  }, [state])

  const analyticIds = ['dashboard', 'media-analytics', 'metric-analytics', 'traffic-analytics', 'infra-health', 'smc7t']
  const configurationIds = ['ag7wk']
  const managementIds = ['inventory']
  const mapsIds = ['precision-agriculture', 'mrt7f', 'dis-resp']
  const allMainMenus = APP_MENU.filter((m) => m.show && m.enabled && m.idParent === '' && m.group !== 'system')
  const analyticMenus = allMainMenus.filter((m) => analyticIds.includes(m.id))
  const configurationMenus = allMainMenus.filter((m) => configurationIds.includes(m.id))
  const managementMenus = allMainMenus.filter((m) => managementIds.includes(m.id))
  const mapsMenus = allMainMenus.filter((m) => mapsIds.includes(m.id)).sort((a, b) => mapsIds.indexOf(a.id) - mapsIds.indexOf(b.id))

  const displayName = user?.firstName
    ? `${user.firstName}${user.lastName ? ' ' + user.lastName : ''}`
    : user?.username ?? 'User'
  const initials = displayName
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  if (pathname.startsWith('/agent')) {
    return (
      <Sidebar collapsible="icon" className="border-r border-border-soft bg-sidebar">
        <SidebarHeader className="h-14 justify-center border-b border-border-soft px-4 py-0">
          <div className="flex items-center gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center border-4 border-primary" aria-hidden="true" />
            {!isCollapsed && <div className="flex min-w-0 items-baseline gap-3"><span className="text-body-lg font-semibold tracking-widest text-font-primary">EVENT</span><span className="font-mono text-body-sm text-font-muted">console</span></div>}
          </div>
        </SidebarHeader>
        <SidebarContent className="gap-0 px-2 py-4">
          {AGENT_MENU_GROUPS.map((group) => (
            <SidebarGroup key={group.label} className="mb-4 p-0">
              {!isCollapsed && <SidebarGroupLabel className="h-8 px-4 font-mono text-label-sm font-semibold uppercase tracking-widest text-font-muted">{group.label}</SidebarGroupLabel>}
              <SidebarGroupContent>
                <SidebarMenu className="gap-1">
                  {group.items.map((item) => {
                    const active = item.path ? pathname.startsWith(item.path) : false
                    const content = <><i className={`ph ph-${item.icon} shrink-0 text-body-lg ${active ? 'text-primary' : 'text-font-secondary'}`} aria-hidden="true" /><span className="truncate">{item.label}</span>{item.badge && <span className="ml-auto flex size-6 items-center justify-center rounded-full bg-warning-light text-label-sm font-semibold text-warning-bold">{item.badge}</span>}</>
                    return <SidebarMenuItem key={item.label}>{item.path ? <SidebarMenuButton asChild isActive={active} tooltip={item.label} className={active ? 'h-11 rounded-md border-l-2 border-primary bg-item-active px-4 text-font-primary hover:bg-item-active' : 'h-11 rounded-md px-4 text-font-secondary hover:bg-item-active hover:text-font-primary'}><NavLink to={item.path}>{content}</NavLink></SidebarMenuButton> : <SidebarMenuButton type="button" tooltip={item.label} className="h-11 rounded-md px-4 text-font-secondary hover:bg-item-active hover:text-font-primary">{content}</SidebarMenuButton>}</SidebarMenuItem>
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter className="border-t border-border-soft p-2">
          <SidebarMenu><SidebarMenuItem><SidebarMenuButton type="button" tooltip="Ciutkan" onClick={toggleSidebar} className="h-10 text-font-secondary hover:bg-item-active hover:text-font-primary"><i className="ph ph-sidebar-simple" aria-hidden="true" />{!isCollapsed && <span>Ciutkan</span>}</SidebarMenuButton></SidebarMenuItem></SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
    )
  }

  return (
    <Sidebar collapsible="icon" className="border-r border-border-primary">
      {/* Company header */}
      <SidebarHeader className="border-b border-border-primary p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="h-12 px-2 rounded-lg data-[state=open]:bg-background-secondary"
                  tooltip="Argus"
                >
                  <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-white shrink-0">
                    <i className="ph ph-shield-chevron text-sm" />
                  </div>
                  {!isCollapsed && (
                    <>
                      <div className="flex flex-col gap-0.5 leading-none min-w-0">
                        <span className=" font-semibold text-font-primary truncate">Argus</span>
                        <span className="text-label-sm text-font-secondary truncate">Enterprise</span>
                      </div>
                      <i className="ph ph-caret-up-down text-font-secondary ml-auto shrink-0" />
                    </>
                  )}
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-56 rounded-lg"
                align="start"
                side="bottom"
                sideOffset={4}
              >
                <DropdownMenuLabel className="text-label-sm text-font-secondary">Workspace</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="gap-2">
                  <div className="flex size-6 items-center justify-center rounded bg-primary/10">
                    <i className="ph ph-shield-chevron text-primary text-sm" />
                  </div>
                  <span className="">Argus Enterprise</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Main nav */}
      <SidebarContent>
        <SidebarGroup>
          {isCollapsed
            ? <></>
            : <SidebarGroupLabel className="text-label-sm text-font-disabled uppercase tracking-wider">Konfigurasi</SidebarGroupLabel>
          }
          <SidebarGroupContent>
            <NavItems items={configurationMenus} />
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          {isCollapsed
            ? <></>
            : <SidebarGroupLabel className="text-label-sm text-font-disabled uppercase tracking-wider">Analytic</SidebarGroupLabel>
          }
          <SidebarGroupContent>
            <NavItems items={analyticMenus} />
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          {isCollapsed
            ? <div className="flex h-2 items-center px-2 -mt-2 mb-1"><hr className="w-full border-border-primary" /></div>
            : <SidebarGroupLabel className="text-label-sm text-font-disabled uppercase tracking-wider">Management</SidebarGroupLabel>
          }
          <SidebarGroupContent>
            <NavItems items={managementMenus} />
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          {isCollapsed
            ? <div className="flex h-2 items-center px-2 -mt-2 mb-1"><hr className="w-full border-border-primary" /></div>
            : <SidebarGroupLabel className="text-label-sm text-font-disabled uppercase tracking-wider">Maps</SidebarGroupLabel>
          }
          <SidebarGroupContent>
            <NavItems items={mapsMenus} />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer: user profile */}
      <SidebarFooter className="border-t border-border-primary p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="h-12 px-2 rounded-lg data-[state=open]:bg-background-secondary"
                  tooltip={displayName}
                >
                  <div className="size-8 shrink-0">
                    <Avatar className="size-8 rounded-lg">
                      <AvatarImage src={user?.avatar} alt={displayName} />
                      <AvatarFallback className="rounded-lg bg-primary text-white text-label-sm font-semibold">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  {!isCollapsed && (
                    <>
                      <div className="flex flex-col gap-0.5 leading-none min-w-0">
                        <span className=" font-semibold text-font-primary truncate">{displayName}</span>
                        <span className="text-label-sm text-font-secondary truncate">{user?.email ?? ''}</span>
                      </div>
                      <i className="ph ph-caret-up-down text-font-secondary ml-auto shrink-0" />
                    </>
                  )}
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-56 rounded-lg"
                align="end"
                side="top"
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-3 py-2">
                    <Avatar className="size-8 rounded-lg shrink-0">
                      <AvatarImage src={user?.avatar} alt={displayName} />
                      <AvatarFallback className="rounded-lg bg-primary text-white text-label-sm font-semibold">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className=" font-semibold text-font-primary truncate">{displayName}</span>
                      <span className="text-label-sm text-font-secondary truncate">{user?.email ?? ''}</span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    onClick={toggleTheme}
                    className="gap-2 "
                  >
                    <i className={`ph ${theme === 'dark' ? 'ph-sun' : 'ph-moon'} text-base text-font-secondary`} />
                    {theme === 'dark' ? 'Light mode' : 'Dark mode'}
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 ">
                    <i className="ph ph-user text-base text-font-secondary" />
                    Account
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 ">
                    <i className="ph ph-gear text-base text-font-secondary" />
                    Settings
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={clearAuth}
                  className="gap-2  text-error"
                >
                  <i className="ph ph-sign-out text-base" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
