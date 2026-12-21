import { createBrowserRouter, createMemoryRouter, RouterProvider } from 'react-router-dom'

import mainRoutes from './main.routes'
import authRoutes from './auth.routes'

const isExportedPage = globalThis.location?.protocol === 'file:'
  || Boolean((globalThis as typeof globalThis & { __EVENT_CONSOLE_EXPORT__?: boolean }).__EVENT_CONSOLE_EXPORT__)
const routes = [...mainRoutes, ...authRoutes]
const router = isExportedPage
  ? createMemoryRouter(routes, { initialEntries: ['/agent'] })
  : createBrowserRouter(routes)

const RouteIndex = () => {
  return (
    <RouterProvider router={router} />
  )
}

export default RouteIndex
