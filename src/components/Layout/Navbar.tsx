import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Activity, Home, FileSearch, Info, User } from "lucide-react";
import DMDIcon from "@/components/ui/dmd-icon";
import ThemeToggle from "@/components/ui/theme-toggle";

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/detection", label: "Detection", icon: FileSearch },
    { path: "/model-info", label: "Model Info", icon: Activity },
    { path: "/about", label: "About", icon: User },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <DMDIcon className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-primary">DMD Detector</span>
        </Link>

        <div className="flex items-center space-x-1">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Button
              key={path}
              variant={location.pathname === path ? "default" : "ghost"}
              size="sm"
              asChild
            >
              <Link to={path} className="flex items-center space-x-2">
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            </Button>
          ))}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;