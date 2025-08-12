
import { ReactNode } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import UserAvatar from "./UserAvatar";

interface MainLayoutProps {
  children?: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  if (isLoginPage) {
    return <Outlet />;
  }
const userName= "Ganesh Palli"
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-auto">
        {/* Header */}
        <header className="h-24 border-b bg-white flex items-center justify-between px-6 shadow-sm">
        <div className="ml-32">
        <h1 className="text-xl font-bold text-gray-900">Welcome {userName}!</h1>
        <h2 className=" text-gray-600 mt-1">Generate Interview Link</h2>
      </div>
      <div className="mr-16">
          <UserAvatar
            name="Ganesh palli"
            email="Ganesh@example.com"
          />
         </div> 
        </header>
        
        {/* Main content */}
        <main className="flex-1 overflow-auto">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
