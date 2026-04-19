import { Outlet } from "react-router"

const AuthLayout = () => {
  return (
    <div className="w-screen h-screen overflow-hidden flex flex-row items-center justify-center bg-gray-50">
      <Outlet />
    </div>
  )
}

export default AuthLayout
