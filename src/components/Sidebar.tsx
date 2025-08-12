
import { Home, Users, LogOut } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="w-60 bg-white border-r h-screen flex flex-col">
      <div className="p-4 border-b">
        <Link to="/dashboard" className="flex items-center">
        <img src="/logo.svg" alt="" />
        </Link>
      </div>
      <div className="flex-1 py-4">
        <nav className="space-y-1 px-2">
          <Link
            to="/dashboard"
            className={cn(
              "flex items-center gap-3 px-3 py-3 rounded-md text-gray-700 hover:bg-gray-100 transition-colors",
              location.pathname === "/dashboard" && "bg-[#1B2ACB]/10 text-[#1B2ACB] font-medium"
            )}
          >
            <Home size={20} />
            <span>Home</span>
          </Link>
          <Link
            to="/users"
            className={cn(
              "flex items-center gap-3 px-3 py-3 rounded-md text-gray-700 hover:bg-gray-100 transition-colors",
              location.pathname === "/users" && "bg-[#1B2ACB]/10 text-[#1B2ACB] font-medium"
            )}
          >
            <Users size={20} />
            <span>Users Data</span>
          </Link>
        </nav>
      </div>
      <div className="p-4 border-t">
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-3 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
