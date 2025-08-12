
import { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="text-blue-700 text-9xl font-bold">404</div>
        <h1 className="text-3xl font-bold text-gray-900">Page not found</h1>
        <p className="text-gray-600">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Button asChild className="bg-blue-700 hover:bg-blue-800">
          <Link to="/dashboard">Go back home</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
