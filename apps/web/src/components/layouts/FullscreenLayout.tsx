import { Outlet } from 'react-router-dom'

function FullscreenLayout() {
  return (
    <div className="h-screen w-full overflow-auto">
      <Outlet />
    </div>
  )
}

export default FullscreenLayout
