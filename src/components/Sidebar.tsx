
import { Home, Users, LogOut } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="w-60 bg-white border-r h-screen flex flex-col">
      <div className="p-4 border-b">
        <Link to="/" className="flex items-center">
          <div className="text-[#1B2ACB] text-xl font-bold flex items-center">
            <svg
              className="w-6 h-6 mr-2"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8 12H16M12 16V8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            JOB SPRING
          </div>
        </Link>
      </div>
      <div className="flex-1 py-4">
        <nav className="space-y-1 px-2">
          <Link
            to="/"
            className={cn(
              "flex items-center gap-3 px-3 py-3 rounded-md text-gray-700 hover:bg-gray-100 transition-colors",
              location.pathname === "/" && "bg-[#1B2ACB]/10 text-[#1B2ACB] font-medium"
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
          to="/logout"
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
