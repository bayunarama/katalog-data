---
name: reactjs-routing
description: Route registration and management for this React project using react-router-dom v6. Use when adding a new page, registering a route, restructuring navigation, or debugging route mismatches. Single source of truth is src/routes/main.routes.tsx — supports multiple layouts under a shared root path.
argument-hint: "[page name or feature path]"
---

# React Routing Skill

Handles all route registration in this project. Routing is centralized — one file, multi-layout pattern.

---

## Source of Truth

```
src/routes/main.routes.tsx
```

Routes are grouped by layout under a shared `path: '/'` root. Each layout group is a pathless route (`element` only, no `path`) with its own `children`. No split route files.

---

## Todo Checklist

When adding a new route, create a `TodoWrite` checklist:

```
[ ] Determine which layout the page belongs to (AppLayout, TopLayout, etc.)
[ ] Create page component at src/pages/{feature}/{FeatureName}Page.tsx
[ ] Add lazy import in main.routes.tsx
[ ] Add route entry under the correct layout group's children
[ ] Verify: page loads at correct path
```

---

## Pattern

```tsx
// src/routes/main.routes.tsx
import { lazy } from 'react'
import { RouteObject } from 'react-router-dom'
import AppLayout from '@/components/layouts/AppLayout'
import TopLayout from '@/components/layouts/TopLayout'

const Dashboard   = lazy(() => import('@/pages/dashboard/DashboardPage'))
const SidebarPage = lazy(() => import('@/pages/sidebar-feature/SidebarPage'))
const FullPage    = lazy(() => import('@/pages/full-feature/FullPage'))

const mainRoutes: RouteObject[] = [
  {
    path: '/',
    children: [
      // Group 1 — pages that use AppLayout (sidebar + header)
      {
        element: <AppLayout />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: 'sidebar-feature', element: <SidebarPage /> },
        ],
      },
      // Group 2 — pages that use TopLayout (top-nav only, full canvas)
      {
        element: <TopLayout />,
        children: [
          { path: 'full-feature', element: <FullPage /> },
        ],
      },
    ],
  },
]

export default mainRoutes
```

---

## Adding a Route to an Existing Layout

Append to the matching layout group's `children`. Example — adding `reports` under `AppLayout`:

```tsx
{ path: 'reports', element: <Reports /> },
```

## Adding a Route with a New Layout

Add a new pathless group sibling inside the root `children`:

```tsx
{
  element: <BlankLayout />,
  children: [
    { path: 'new-section', element: <NewPage /> },
  ],
},
```

---

## Rules

- Always `lazy()` for page-level imports — never static import pages
- `path` uses kebab-case, mirrors the feature folder name under `src/pages/`
- Root entry is always `path: '/'` with `children` — never put `element` on the root
- Layout groups are pathless (`element` only) — they wrap children, not define URLs
- Never add a bare top-level route outside the root `path: '/'`
- Page file naming: `{FeatureName}Page.tsx` under `src/pages/{feature}/`
