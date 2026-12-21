---
name: reactjs-app-layout
description: Step-by-step guide to build the application layout shell from scratch. Covers AppLayout, AppHeader, shell components, route nesting with Outlet, menu config separation, and design-system alignment for shadcn-based Tactical templates.
---

# App Layout Skill (React / TypeScript)

---

## Design-System Prerequisite

Before writing layout code in `apps/`, read `design/design-system.md` and the active `design/[platform]/[theme]/DESIGN.md`.

For shadcn-based templates:

- Use shadcn/Radix only where it provides behavior/accessibility.
- Layout shell visuals must follow active `DESIGN.md`, not raw shadcn defaults.
- If the active design is Tactical, the shell contract is `h-12` topbar, `w-[220px]` sidebar, and `bg-background-secondary border-border-primary` shell surfaces. Background of the main canvas comes from `body {}` CSS — do **not** set `bg-background-primary` on layout wrappers. If another design is active, use that design's shell contract instead.
- In the current Tactical shell, `AppHeader` may remain an operational/status bar. Primary page navigation is typically rendered in `AppSidebar` from `APP_MENU`.

## ⚠️ Critical: shadcn Sidebar is Non-Fixed in This Project

The shadcn `Sidebar` component in `src/components/ui/sidebar.tsx` **has been modified** from its upstream default. The desktop panel no longer uses `position: fixed` — it is a standard flex column that participates in the layout flow.

**Do NOT** add `top-*`, `inset-y-0`, or `fixed` to any `<Sidebar>` className. The sidebar width is controlled entirely by the `--sidebar-width` and `--sidebar-width-icon` CSS variables set on `SidebarProvider`.

The `SidebarProvider` wrapper uses `h-full` (not `min-h-svh`) so it fills the parent container.

## Layout Region Contract — No Header/Sidebar Overlap

Use the vertical-column + inner-row topology:

```
SidebarProvider (h-full, flex col)
  └── AppHeader        (h-12, shrink-0, full width)
  └── inner row (flex-1, min-h-0, overflow-hidden)
        ├── AppSidebar (non-fixed flex column, shrinks/expands via CSS var)
        └── main       (flex-1, overflow-auto)
```

Preferred topology:

```tsx
<SidebarProvider
  style={{ '--sidebar-width': '15rem', '--sidebar-width-icon': '3.75rem' } as React.CSSProperties}
>
  <div className="flex h-full w-full flex-col overflow-hidden text-font-primary">
    <AppHeader />
    <div className="flex min-h-0 flex-1 overflow-hidden">
      <AppSidebar />
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  </div>
</SidebarProvider>
```

Or if there is no header, use `SidebarInset` directly:

```tsx
<SidebarProvider style={{ '--sidebar-width': '15rem', '--sidebar-width-icon': '3.75rem' } as React.CSSProperties}>
  <AppSidebar />
  <SidebarInset className="overflow-auto">
    <Outlet />
  </SidebarInset>
</SidebarProvider>
```

Forbidden shell patterns:

```tsx
// ❌ Fixed sidebar — causes overlap on map/fullscreen pages
<Sidebar className="fixed inset-y-0 top-12 h-[calc(100svh-3rem)]" />

// ❌ SidebarProvider with min-h-svh — breaks h-full container
<SidebarProvider className="min-h-svh" />
```

**⚠️ Never create a second sidebar or layout wrapper inside a feature component.** `AppLayout` already provides the shell (header + sidebar + main). Adding another `<aside>`, `<SidebarProvider>`, or layout wrapper inside a feature causes double layout. Default to `AppLayout` for every new page. Only use `TopLayout` or `BlankLayout` when the task explicitly requests it. For in-page section switching, use tabs — not a second sidebar.

**Scrolling:** `main`, sidebar body, drawers, and panels **must** use **`PerfectScrollArea`** (mandatory — **`skills/reactjs-responsive/SKILL.md`** § *Scrollable regions*). Global rails/thumbs use design tokens in **`styles/components.css`**. Keep bounded height (`flex-1 min-h-0` on the chain).

## Step 1 — Create menu config files

### `src/config/menu/app.menu.ts`

Top-level nav tabs visible to all authenticated users.

```ts
import type { IMenu } from "@/types/menu";

export const APP_MENU: IMenu[] = [
  {
    id: "xxxxx", // unique 5-7 char — check SKILL.md menu-config for existing IDs
    idParent: "",
    display: "Dashboard",
    name: "dashboard",
    path: "/",
    show: true,
    search: true,
    enabled: true,
    group: "data",
    type: "menu",
    icon: "gauge", // Phosphor icon slug
    seo: { title: "Dashboard", description: "" },
    additional: {
      container: "full",
      iconType: "phosphor",
      iconStyle: "regular",
      iconStyleActive: "fill",
      mainPage: true,
      redirectToEnabled: false,
      redirectTo: "",
    },
    privileges: [
      { label: "View", value: "view", description: "", type: "administrator" },
    ],
  },
];
```

### `src/config/menu/administrator.menu.ts`

Admin panel menus — role-gated, rendered in admin sidebar only.

```ts
import type { IMenu } from "@/types/menu";

export const ADMINISTRATOR_MENU: IMenu[] = [
  // add admin menus here
];
```

### `src/config/menu/index.ts`

```ts
export { APP_MENU } from "./app.menu";
export { ADMINISTRATOR_MENU } from "./administrator.menu";

import { APP_MENU } from "./app.menu";
import { ADMINISTRATOR_MENU } from "./administrator.menu";

export const ALL_MENUS = () => [...APP_MENU, ...ADMINISTRATOR_MENU];
```

---

## Step 2 — Create AppHeader

The header content is dynamic — adjust according to project needs. Minimum required components:

```tsx
// src/components/layouts/AppHeader.tsx
import { NavLink } from "react-router-dom";
import { cn } from "@/utils/cn";
import { APP_MENU } from "@/config/menu/app.menu";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function AppHeader() {
  const visibleNav = APP_MENU.filter((item) => item.show && item.enabled);

  return (
    <header className="flex h-12 shrink-0 select-none items-center gap-4 border-b border-border-primary bg-background-secondary px-4">
      <SidebarTrigger className="rounded-none text-font-secondary hover:text-font-primary" />

      {/* Nav tabs — driven by APP_MENU */}
      <nav className="flex items-center gap-1">
        {visibleNav.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-1.5 rounded-none px-3 py-1.5 text-label-sm font-semibold uppercase tracking-[0.08em] transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-font-secondary hover:bg-background-primary hover:text-font-primary",
              )
            }
          >
            {item.display}
          </NavLink>
        ))}
      </nav>

      <div className="flex-1" />

      {/* Right slot — add brand, clock, status, actions as needed */}
    </header>
  );
}
```

**Optional additions** — add according to project needs:

| Element        | Hook / util                                                   |
| -------------- | ------------------------------------------------------------- |
| Live clock     | `useClock()` — `setInterval` 1s, cleared on unmount           |
| Online status  | `useOnlineStatus()` — `navigator.onLine` + event listeners    |
| Brand / logo   | Hardcoded in AppHeader — not driven by config                 |
| Action buttons | Inline — gunakan Phosphor icon `<i className="ph ph-{name}">` |

---

## Step 3 — Create AppSidebar

The sidebar renders grouped nav items from `APP_MENU`, a workspace switcher in the header, and a user profile dropdown in the footer. Use `collapsible="icon"` for icon-only collapse mode.

```tsx
// src/components/layouts/AppSidebar.tsx
import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import type { IMenu } from '@/types/menu'
import { APP_MENU } from '@/config/menu/app.menu'
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup,
  SidebarGroupContent, SidebarGroupLabel, SidebarHeader,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarRail,
  SidebarTrigger, useSidebar,
} from '@/components/ui/sidebar'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup,
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useTheme } from '@/hooks/use-theme'
import { useAuthStore } from '@/stores/useAuthStore'

function NavItems({ items }: { items: IMenu[] }) {
  const { pathname } = useLocation()
  return (
    <SidebarMenu>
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
                <span className="text-label-sm font-medium">{menu.display}</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )
      })}
    </SidebarMenu>
  )
}

export default function AppSidebar() {
  const { theme, toggleTheme } = useTheme()
  const { state } = useSidebar()
  const isCollapsed = state === 'collapsed'
  const prevState = useRef(state)
  const { user, clearAuth } = useAuthStore()

  // Dispatch resize so charts/maps recalculate after sidebar transition
  useEffect(() => {
    if (prevState.current === state) return
    prevState.current = state
    const t = setTimeout(() => window.dispatchEvent(new Event('resize')), 200)
    return () => clearTimeout(t)
  }, [state])

  // Group menus by logical category — adjust IDs to match your APP_MENU
  const analyticIds = ['dashboard', 'media-analytics', 'precision-agriculture', 'metric-analytics']
  const managementIds = ['inventory']
  const allMainMenus = APP_MENU.filter((m) => m.show && m.enabled && m.idParent === '' && m.group !== 'system')
  const analyticMenus = allMainMenus.filter((m) => analyticIds.includes(m.id))
  const managementMenus = allMainMenus.filter((m) => managementIds.includes(m.id))

  const displayName = user?.firstName
    ? `${user.firstName}${user.lastName ? ' ' + user.lastName : ''}`
    : user?.username ?? 'User'
  const initials = displayName.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()

  return (
    <Sidebar collapsible="icon" className="border-r border-border-primary">
      {/* Workspace switcher */}
      <SidebarHeader className="border-b border-border-primary p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size="lg" className="h-12 px-2 rounded-lg data-[state=open]:bg-background-secondary" tooltip="Argus">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-white shrink-0">
                    <i className="ph ph-shield-chevron text-sm" />
                  </div>
                  {!isCollapsed && (
                    <>
                      <div className="flex flex-col gap-0.5 leading-none min-w-0">
                        <span className="text-label-sm font-semibold text-font-primary truncate">Argus</span>
                        <span className="text-label-sm text-font-secondary truncate">Enterprise</span>
                      </div>
                      <i className="ph ph-caret-up-down text-font-secondary ml-auto shrink-0" />
                    </>
                  )}
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 rounded-lg" align="start" side="bottom" sideOffset={4}>
                <DropdownMenuLabel className="text-label-sm text-font-secondary">Workspace</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="gap-2">
                  <div className="flex size-6 items-center justify-center rounded bg-primary/10">
                    <i className="ph ph-shield-chevron text-primary text-sm" />
                  </div>
                  <span className="text-label-sm">Argus Enterprise</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Grouped nav */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-label-sm text-font-disabled uppercase tracking-wider">Analytic</SidebarGroupLabel>
          <SidebarGroupContent>
            <NavItems items={analyticMenus} />
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel className="text-label-sm text-font-disabled uppercase tracking-wider">Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <NavItems items={managementMenus} />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* User profile + collapse toggle */}
      <SidebarFooter className="border-t border-border-primary p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size="lg" className="h-12 px-2 rounded-lg data-[state=open]:bg-background-secondary" tooltip={displayName}>
                  <div className="size-8 shrink-0">
                    <Avatar className="size-8 rounded-lg">
                      <AvatarImage src={user?.avatar} alt={displayName} />
                      <AvatarFallback className="rounded-lg bg-primary/10 text-primary text-label-sm font-semibold">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  {!isCollapsed && (
                    <>
                      <div className="flex flex-col gap-0.5 leading-none min-w-0">
                        <span className="text-label-sm font-semibold text-font-primary truncate">{displayName}</span>
                        <span className="text-label-sm text-font-secondary truncate">{user?.email ?? ''}</span>
                      </div>
                      <i className="ph ph-caret-up-down text-font-secondary ml-auto shrink-0" />
                    </>
                  )}
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 rounded-lg" align="end" side="top" sideOffset={4}>
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-3 py-2">
                    <Avatar className="size-8 rounded-lg shrink-0">
                      <AvatarImage src={user?.avatar} alt={displayName} />
                      <AvatarFallback className="rounded-lg bg-primary/10 text-primary text-label-sm font-semibold">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="text-label-sm font-semibold text-font-primary truncate">{displayName}</span>
                      <span className="text-label-sm text-font-secondary truncate">{user?.email ?? ''}</span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={toggleTheme} className="gap-2 text-label-sm">
                    <i className={`ph ${theme === 'dark' ? 'ph-sun' : 'ph-moon'} text-base text-font-secondary`} />
                    {theme === 'dark' ? 'Light mode' : 'Dark mode'}
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 text-label-sm">
                    <i className="ph ph-user text-base text-font-secondary" />
                    Account
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 text-label-sm">
                    <i className="ph ph-gear text-base text-font-secondary" />
                    Settings
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={clearAuth} className="gap-2 text-label-sm text-error">
                  <i className="ph ph-sign-out text-base" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="border-t border-border-primary">
          <SidebarTrigger className="w-full h-10 rounded-none text-font-secondary hover:text-font-primary hover:bg-background-secondary" />
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
```

**Key patterns:**
- `NavItems` is a local helper — keeps the render loop separate from sidebar shell logic
- `isCollapsed` from `useSidebar()` gates the expanded-only content (`{!isCollapsed && ...}`)
- `useEffect` dispatches `resize` after sidebar transition so charts/maps recalculate
- Menu groups are filtered from `APP_MENU` by ID arrays — adjust `analyticIds` / `managementIds` per project
- `SidebarTrigger` in the footer acts as the collapse toggle — full-width, borderless

---

## Step 4 — Create AppLayout

```tsx
// src/components/layouts/AppLayout.tsx
import { Outlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppHeader } from "@/components/layouts/AppHeader";
import AppSidebar from "@/components/layouts/AppSidebar";

export default function AppLayout() {
  return (
    <SidebarProvider
      style={{ '--sidebar-width': '15rem', '--sidebar-width-icon': '3.75rem' } as React.CSSProperties}
    >
      <div className="flex h-full w-full flex-col overflow-hidden text-font-primary">
        <AppHeader />
        <div className="flex min-h-0 flex-1 overflow-hidden">
          <AppSidebar />
          <main className="flex-1 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
```

If the layout has no header (sidebar-only shell):

```tsx
export default function AppLayout() {
  return (
    <SidebarProvider
      style={{ '--sidebar-width': '15rem', '--sidebar-width-icon': '3.75rem' } as React.CSSProperties}
    >
      <AppSidebar />
      <SidebarInset className="overflow-auto">
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
}
```

---

## Step 5 — Wire routes with Outlet

```tsx
// src/routes/main.routes.tsx
import AppLayout from "@/components/layouts/AppLayout";
import AuthGuard from "./guards/AuthGuard";
import { lazy } from "react";

const Dashboard = lazy(() => import("@/pages/dashboard/index"));

const mainRoutes = [
  {
    path: "/",
    element: (
      <AuthGuard>
        <AppLayout />
      </AuthGuard>
    ),
    children: [
      { index: true, element: <Dashboard /> },
      // add more children here — they render inside <Outlet />
    ],
  },
];

export default mainRoutes;
```

---

## Adding a New Page

1. Create `src/pages/{page-name}/PageNamePage.tsx`
2. Add child route in `main.routes.tsx`
3. Add entry to `APP_MENU` in `app.menu.ts` (follow `menu-config` rules for unique ID) unless the task explicitly says the route is hidden/non-navigable
4. The page automatically appears in the navigation surface that reads `APP_MENU` and renders inside `<Outlet />`

---

## Adding an Admin Page

1. Create page at `src/pages/administrator/{page-name}/PageNamePage.tsx`
2. Add child route under the admin route group in `admin.routes.tsx` with `<RoleGuard allowedRoles={['admin']}>`
3. Add entry to `ADMINISTRATOR_MENU` in `administrator.menu.ts` unless the task explicitly says the route is hidden/non-navigable

## Hidden Route Exception

Skip menu wiring only when the prompt/task explicitly says the route is one of:

- hidden/internal
- callback-only
- redirect-only
- modal-only
- utility route with no direct navigation entry

If the task is silent on this, assume the page should be reachable from navigation and wire the matching menu entry.

---

## Rules & Constraints

### File Locations

- Layout components live in `src/components/layouts/` — never in `src/pages/`, `src/components/ui/`, or `src/layouts/`
- One `AppLayout.tsx` per application — never duplicate
- Layout files do not import page-level components

### Route Structure — Layout via Outlet

All authenticated routes MUST be nested under `AppLayout` using React Router `<Outlet />`.

#### ❌ Wrong

```tsx
// ❌ Each route renders its own layout — no shared shell
{ path: '/', element: <AuthGuard><Dashboard /></AuthGuard> }
{ path: '/prediksi-risiko', element: <AuthGuard><PrediksiRisiko /></AuthGuard> }
```

### AppLayout Rules

- `<Outlet />` is the ONLY place page content renders — never hardcode page content in AppLayout
- Header, sidebar, and main content must occupy separate non-overlapping regions
- **Never** use `fixed`, `inset-y-0`, or `top-*` on `<Sidebar>` — the `sidebar.tsx` primitive has been patched to be non-fixed
- Sidebar state must come from shadcn `SidebarProvider`; do not duplicate competing sidebar state in a global store
- **Never** add `bg-background-*` classes to container/layout wrappers (`SidebarProvider`, `SidebarInset`, outer `div`, `main`). Background is set once in `body {}` CSS — layout containers must not override it. Exception: `bg-background-*` is allowed on interactive elements (hover states, active states) such as `hover:bg-background-primary` on buttons/menu items
- Navigation items must come from `src/config/menu/*`; do not define hardcoded menu arrays in `AppLayout`, `AppHeader`, or `AppSidebar`
- Do not leave a new user-facing page unreachable: route wiring and menu wiring belong to the same implementation unit unless the route is explicitly hidden

### AppHeader Rules

| Element              | Rule                                                                               |
| -------------------- | ---------------------------------------------------------------------------------- |
| Hamburger            | Uses shadcn `SidebarTrigger` inside `SidebarProvider`; no duplicated local/global sidebar state |
| Brand (logo + title) | Hardcoded in AppHeader — not driven by config                                      |
| Nav tabs             | Driven by `APP_MENU` from `src/config/menu/app.menu.ts` — filter `show && enabled` |
| Clock                | Local `useClock()` hook — `setInterval` 1s, cleared on unmount                     |
| Online status        | Local `useOnlineStatus()` hook — `navigator.onLine` + event listeners              |
| Shell icons          | Phosphor Web CSS only — `<i className="ph ph-{name}">` — no React icon imports     |

**Forbidden in AppHeader:**

- ❌ Page-specific data fetching
- ❌ Direct route navigation (use `<NavLink>`, not `useNavigate`)
- ❌ Importing from `lucide-react` or any React icon package
- ❌ Hardcoded menu items — always read from `APP_MENU`
- ❌ Local arrays like `const menuItems = [...]` in layout/sidebar/header components

### Menu Config Separation

| File                    | Contains                                 | Used By                           |
| ----------------------- | ---------------------------------------- | --------------------------------- |
| `app.menu.ts`           | `APP_MENU` — top-level nav tabs          | `AppHeader` nav loop              |
| `administrator.menu.ts` | `ADMINISTRATOR_MENU` — admin panel items | Admin sidebar                     |
| `index.ts`              | `ALL_MENUS()` — spreads both             | Permission checker, global search |

- Never import `ADMINISTRATOR_MENU` in `AppHeader`
- Never import `APP_MENU` in admin sidebar components
- Always import from `@/config/menu/app.menu` (specific) or `@/config/menu` (via index)

### Shell vs Page Components

| Characteristic                    | Layout (`components/layouts/`) | Page (`pages/{name}/`) |
| --------------------------------- | --------------------------- | ---------------------- |
| Renders once per session          | ✅                          | ❌                     |
| Can access global auth state      | ✅                          | ✅                     |
| Can fetch page-specific data      | ❌                          | ✅                     |
| Receives data props from pages    | ❌                          | —                      |
| Mounted/unmounted on route change | ❌                          | ✅                     |

---

## Pre-Submission Checklist

- [ ] All authenticated routes nested under `AppLayout` with `<Outlet />`
- [ ] Header, sidebar, and main content are separate non-overlapping regions
- [ ] `<Sidebar>` has NO `fixed`, `inset-y-0`, or `top-*` class — sidebar is non-fixed in this project
- [ ] `SidebarProvider` uses `h-full` (not `min-h-svh`)
- [ ] Sidebar width set via `--sidebar-width` CSS var on `SidebarProvider`, not hardcoded on `<Sidebar>`
- [ ] `AppHeader` reads nav from `APP_MENU`, not hardcoded
- [ ] `AppSidebar` reads nav from `APP_MENU` or the correct menu config, not a local hardcoded array
- [ ] Shell icons use `<i className="ph ph-{name}">` — no lucide-react imports
- [ ] Sidebar state owned by `SidebarProvider`, not a global store
- [ ] No page content hardcoded inside `AppLayout`
- [ ] `app.menu.ts` and `administrator.menu.ts` are separate files with distinct exports
- [ ] `src/config/menu/index.ts` exports `ALL_MENUS()`
