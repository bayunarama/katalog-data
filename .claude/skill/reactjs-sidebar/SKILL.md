---
name: reactjs-sidebar
description: Step-by-step guide to build and fix the app sidebar using shadcn/ui. Covers CSS variables, active state, trigger placement, active DESIGN.md token/variant overrides, and common sidebar bugs.
---

# Sidebar Skill (React / TypeScript)

> Step-by-step guide to build and fix the app sidebar using shadcn/ui.

---

## Core Rule

Use shadcn Sidebar for behavior/accessibility (`SidebarProvider`, collapse state, keyboard/focus behavior, `asChild`). Do not keep the default shadcn visual style if it conflicts with `design/[platform]/[theme]/DESIGN.md`.

**Scroll:** `<SidebarContent>` (and any long nav/list inside the sidebar) **must** wrap overflow content in **`PerfectScrollArea`** — mandatory project standard; themed via `styles/components.css`. Supply `min-h-0 flex-1` on the flex chain. Details: **`skills/reactjs-responsive/SKILL.md`** § *Scrollable regions*.

### You may edit the shadcn sidebar module itself

Default radii, widths, rings, and muted colors come from **`src/components/ui/sidebar.tsx`** (generated shadcn code): `SIDEBAR_WIDTH`, `sidebarMenuButtonVariants`, `Sidebar` / `SidebarHeader` shell classes, etc. When switching design systems or aligning to a new `DESIGN.md`, **open this file and adjust those constants and `cva` variant strings** so they match the sidebar contract — not only `AppSidebar.tsx` and CSS variables. Preserve Radix behavior and `data-*` hooks; change presentation only.

The sidebar must render according to the active `DESIGN.md` sidebar contract. Example when the active design is Tactical:

- Container: `bg-sidebar border-r border-border-primary` (width via CSS var)
- Active item: `border-l-2 border-primary text-primary bg-primary/10`
- Hover item: `hover:bg-background-primary hover:text-font-primary`

## ⚠️ Critical: Sidebar is Non-Fixed in This Project

`src/components/ui/sidebar.tsx` **has been modified** from the upstream shadcn default. The desktop panel no longer uses `position: fixed` — it is a **regular flex column** in the layout flow.

**Consequences:**
- ❌ Do NOT add `fixed`, `inset-y-0`, `top-*`, or `h-[calc(100svh-*)]` to `<Sidebar>` className
- ✅ Sidebar width is controlled by `--sidebar-width` / `--sidebar-width-icon` CSS vars on `SidebarProvider`
- ✅ Collapse/expand animation is `transition-[width] duration-200 ease-linear` on the sidebar's wrapper div
- ✅ No layout offset needed even when a full-width header exists — the header and sidebar row are separate flex items

Correct topology (sidebar + header coexist without offset hacks):

```tsx
<SidebarProvider
  style={{ '--sidebar-width': '15rem', '--sidebar-width-icon': '3.75rem' } as React.CSSProperties}
>
  <div className="flex h-full w-full flex-col overflow-hidden">
    <AppHeader />                          {/* full-width header */}
    <div className="flex min-h-0 flex-1 overflow-hidden">
      <AppSidebar />                       {/* non-fixed sidebar */}
      <main className="flex-1 overflow-auto"><Outlet /></main>
    </div>
  </div>
</SidebarProvider>
```

## Step 1 — Verify CSS Variables

Before anything else, confirm `src/styles/variables.css` has:

```css
:root {
  --sidebar: var(--bg-secondary);
  --sidebar-foreground: var(--font-primary);
  --sidebar-primary: var(--primary-base);
  --sidebar-primary-foreground: var(--font-on-accent);
  --sidebar-accent: var(--primary-light);
  --sidebar-accent-foreground: var(--primary-base);
  --sidebar-border: var(--border-primary);
  --sidebar-ring: var(--primary-soft);
}
.dark {
  /* same set with dark-mode token values */
}
```

And `src/styles/tailwind.css` `@theme inline` has all `--color-sidebar-*` aliases.

If missing → add them. Without these the sidebar renders transparent.

---

## Step 2 — Ensure `useIsMobile` Hook Exists

shadcn Sidebar requires `src/hooks/use-mobile.ts`:

```ts
import { useEffect, useState } from "react";
const MOBILE_BREAKPOINT = 768;
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => setIsMobile(mql.matches);
    mql.addEventListener("change", onChange);
    setIsMobile(mql.matches);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return isMobile;
}
```

---

## Step 3 — Build AppSidebar

```tsx
// src/components/layouts/AppSidebar.tsx
import { NavLink, useLocation } from "react-router-dom";
import type { IMenu } from "@/types/menu";
import { APP_MENU } from "@/config/menu/app.menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

// Extracted so useLocation() is not called on every render of AppSidebar
function NavItems({ items }: { items: IMenu[] }) {
  const { pathname } = useLocation();

  return (
    <SidebarMenu>
      {items.map((menu) => {
        const isActive = menu.path === "/" ? pathname === "/" : pathname.startsWith(menu.path);
        return (
          <SidebarMenuItem key={menu.id}>
            <SidebarMenuButton
              asChild
              isActive={isActive}
              size="lg"
              tooltip={menu.display}
              className={
                isActive
                  ? "rounded-none border-l-2 border-primary text-primary bg-primary/10 hover:bg-primary/15 hover:text-primary"
                  : "rounded-none border-l-2 border-transparent text-font-secondary hover:text-font-primary hover:bg-background-primary"
              }
            >
              <NavLink to={menu.path} end={menu.path === "/"}>
                <i className={`ph ph-${menu.icon}${isActive ? " ph-fill" : ""} text-lg`} />
                <span className="text-label-md font-medium">{menu.display}</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}

export default function AppSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  const mainMenus = APP_MENU.filter((m) => m.show && m.enabled && m.idParent === "" && m.group !== "system");
  const systemMenus = APP_MENU.filter((m) => m.show && m.enabled && m.idParent === "" && m.group === "system");

  return (
    <Sidebar collapsible="icon" className="border-r border-border-primary">
      {/* Logo */}
      <SidebarHeader className="h-14 justify-center border-b border-border-primary px-4">
        <div className="flex items-center gap-3 overflow-hidden">
          <i className="ph ph-shield-chevron text-primary text-xl shrink-0" />
          {!isCollapsed && (
            <span className="text-label-md font-bold text-font-primary whitespace-nowrap uppercase tracking-wide">
              Argus
            </span>
          )}
        </div>
      </SidebarHeader>

      {/* Main nav */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <NavItems items={mainMenus} />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* System / Settings + Toggle */}
      <SidebarFooter className="p-0">
        {systemMenus.length > 0 && (
          <div className="border-t border-border-primary">
            <SidebarGroup className="p-0">
              <SidebarGroupContent>
                <NavItems items={systemMenus} />
              </SidebarGroupContent>
            </SidebarGroup>
          </div>
        )}
        <div className="border-t border-border-primary">
          <SidebarTrigger className="w-full h-12 rounded-none text-font-secondary hover:text-font-primary hover:bg-background-primary" />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
```

---

## Step 4 — Wrap Layout in SidebarProvider

See `reactjs-app-layout/SKILL.md` for the full `AppLayout` topology. The sidebar **must** live inside a `SidebarProvider`. Width is set via CSS vars, not Tailwind width classes on `<Sidebar>`.

---

## Sidebar Toggle → Window Resize

**Rule:** Setiap kali sidebar collapse/expand, dispatch `window.dispatchEvent(new Event('resize'))` setelah animasi selesai agar chart (ECharts, Recharts, dll.) dan komponen responsive lain ikut resize.

### Cara implementasi

Gunakan `useSidebar().state` di dalam `AppSidebar` dan pantau perubahannya via `useEffect`:

```tsx
import { useEffect, useRef } from "react"
import { useSidebar } from "@/components/ui/sidebar"

export default function AppSidebar() {
  const { state } = useSidebar()
  const prevState = useRef(state)

  useEffect(() => {
    if (prevState.current === state) return
    prevState.current = state
    // dispatch setelah animasi sidebar selesai (200ms)
    const t = setTimeout(() => window.dispatchEvent(new Event('resize')), 200)
    return () => clearTimeout(t)
  }, [state])

  // ...rest of component
}
```

- Delay `200ms` disesuaikan dengan `transition-[width] duration-200` di `sidebar.tsx`.
- Jangan dispatch saat mount awal (`prevState` guard).
- Jangan gunakan `open` boolean — pakai `state` (`"expanded"` / `"collapsed"`) agar konsisten dengan collapsed-state rules lain di skill ini.

---

## Common Fixes

### Fix: Active nav item not highlighted

- Cause: `isActive` not passed to `SidebarMenuButton`
- Fix: compute `isActive` from `useLocation().pathname` and pass as prop

### Fix: Logo/text overlaps trigger button

- Cause: `SidebarTrigger` outside sidebar, or CSS group selector not working
- Fix: move trigger INSIDE `<SidebarFooter>`; use `{open && <span>text</span>}` for conditional text

### Fix: Sidebar transparent / no background

- Cause: `--sidebar-*` CSS variables undefined
- Fix: add to `variables.css` and `tailwind.css`, mapped to the active `DESIGN.md`

### Fix: Sidebar overlaps / numpuk di atas konten (map, fullscreen pages)

- Cause: adding `fixed`, `inset-y-0`, or `top-*` to `<Sidebar>` className — the sidebar.tsx primitive in this project is non-fixed
- Fix: remove those classes. The sidebar participates in the flex row naturally. No top offset needed.
- Also confirm `SidebarProvider` has `h-full` (not `min-h-svh`) so it fits the `#root` container.

### Fix: Invalid HTML warning (`<a>` inside `<button>`)

- Cause: `<NavLink>` wrapping `<SidebarMenuButton>` without `asChild`
- Fix: add `asChild` to `SidebarMenuButton` so it renders as the NavLink element

### Fix: Sidebar menu is hardcoded

- Cause: `AppSidebar` defines a local array like `const menuItems = [...]`.
- Fix: move the entries to `src/config/menu/app.menu.ts` and render `APP_MENU.filter(...)`.

---

## Rules & Constraints

### Active Navigation State

- Use `useLocation()` to compute `isActive` — do NOT rely on NavLink's render prop inside `SidebarMenuButton`
- Pass `isActive` to `SidebarMenuButton` as a prop — this applies the correct active styles
- Use `asChild` to render `SidebarMenuButton` as the NavLink element
- Source menu items from `APP_MENU` / relevant menu config; never hardcode navigation arrays in layout components

#### ❌ Wrong patterns

```tsx
// ❌ NavLink wraps SidebarMenuButton — invalid HTML (a > button)
<NavLink to={href}>
  <SidebarMenuButton>...</SidebarMenuButton>
</NavLink>;

// ❌ Fixed sidebar — numpuk di atas konten
<Sidebar className="fixed inset-y-0 top-12 h-[calc(100svh-3rem)]" />;

// ❌ CSS group selector for active — unreliable with shadcn sidebar
className = "group-data-[active=true]:font-bold";
```

### Sidebar Trigger Placement

Default: `SidebarTrigger` lives inside `<SidebarFooter>`.

If placed in `AppHeader`, ensure `AppHeader` is inside the same `SidebarProvider` and the layout uses the vertical-column topology.

### Collapsed State — Text Visibility

Use `useSidebar().state` to derive `isCollapsed`, then conditionally render text:

```tsx
// ✅ Correct
const { state } = useSidebar();
const isCollapsed = state === "collapsed";
{!isCollapsed && <span className="font-semibold">App Name</span>}

// ❌ Wrong — CSS group selector unreliable when sidebar animates
<span className="group-data-[collapsible=icon]:hidden">App Name</span>

// ❌ Wrong — open from useSidebar() is the open boolean, prefer state for clarity
const { open } = useSidebar();
{open && <span>text</span>}  // works but less explicit
```

### Provider Requirement

Wrap the entire layout in `SidebarProvider`. `useSidebar()` throws if called outside.

### Config Menu Placement

Settings/config menu item belongs in `<SidebarFooter>`, separated from main nav.

### Active Design Visual Override

- Use shadcn Sidebar for state and accessibility.
- Override `Sidebar`, `SidebarMenuButton`, labels, and trigger with semantic classes from the active `DESIGN.md`.
- Do not import `lucide-react`; use Phosphor Web CSS icons (`<i className="ph ph-{name}" />`).
- Do not keep shadcn defaults like `rounded-md`, `bg-muted`, or `text-muted-foreground` if the active `DESIGN.md` defines a different sidebar style.

---

## Pre-Submission Checklist

- [ ] All `--sidebar-*` variables defined in `variables.css` `:root` AND `.dark`
- [ ] All `--color-sidebar-*` aliases in `tailwind.css` `@theme inline`
- [ ] `<Sidebar>` has NO `fixed`, `inset-y-0`, `top-*`, or `h-[calc(...)]` class
- [ ] `SidebarProvider` has `h-full` (not `min-h-svh`)
- [ ] Sidebar width set via `--sidebar-width` / `--sidebar-width-icon` CSS vars on `SidebarProvider`
- [ ] Active nav item highlighted — uses `useLocation()` + `isActive` prop on `SidebarMenuButton`
- [ ] Sidebar navigation rendered from `src/config/menu/*`, not a hardcoded local array
- [ ] Tactical active/hover classes override default shadcn sidebar appearance
- [ ] No invalid HTML (`<a>` wrapping `<button>`) — `asChild` pattern used
- [ ] `SidebarTrigger` placement is either inside `<SidebarFooter>` or inside `AppHeader` within same `SidebarProvider`
- [ ] Collapsed text hidden via `useSidebar().open` React state (not CSS group selectors)
- [ ] `SidebarProvider` wraps the entire layout
- [ ] `src/hooks/use-mobile.ts` exists and exports `useIsMobile`
- [ ] Settings/system menu in `<SidebarFooter>`, main nav in `<SidebarContent>`
- [ ] Phosphor Web CSS icons used; no React icon package imports
- [ ] Long sidebar nav uses `PerfectScrollArea` (see `skills/reactjs-responsive/SKILL.md`)
