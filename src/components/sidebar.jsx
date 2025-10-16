import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { logout } from "@/redux/slices/authSlice";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Users,
  BookOpen,
  GraduationCap,
  Calendar,
  FileText,
  Settings,
  HelpCircle,
  LogOut,
  Home,
  BarChart3,
  Bell,
  User,
  Building,
  Notebook,
} from "lucide-react";
import { cn } from "@/lib/utils";

const Sidebar = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();
  const dispatch = useDispatch();
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (path) => {
    return location.pathname === path;
  };
  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      href: "/dashboard",
      active: isActive("/dashboard"),
    },
    {
      title: "Faculty",
      icon: GraduationCap,
      href: "/dashboard/faculty",
      active: isActive("/dashboard/faculty"),
    },
    // {
    //   title: 'Non-Teaching Staff',
    //   icon: GraduationCap,
    //   href: '/dashboard/non-teaching-staff',
    //   active: isActive('/dashboard/non-teaching-staff')
    // },
    {
      title: "Contact Us",
      icon: Calendar,
      href: "/dashboard/contact",
      active: isActive("/dashboard/contact"),
    },
    {
      title: "Admission Enquiry",
      icon: BarChart3,
      href: "/dashboard/admission-enquiry",
      active: isActive("/dashboard/admission-enquiry"),
    },
    {
      title: "Notices",
      icon: Notebook,
      href: "/dashboard/notices",
      active: isActive("/dashboard/notices"),
    },
    {
      title: "Testimonials",
      icon: Notebook,
      href: "/dashboard/testimonials",
      active: isActive("/dashboard/testimonials"),
    },
  ];

  const bottomMenuItems = [
    {
      title: "Notifications",
      icon: Bell,
      href: "/notifications",
      badge: "3",
    },
    {
      title: "Settings",
      icon: Settings,
      href: "/settings",
    },
    {
      title: "Help & Support",
      icon: HelpCircle,
      href: "/help",
    },
  ];

  const handleLogout = () => {
    dispatch(logout());
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div
      className={cn(
        "bg-white border-r border-gray-200 h-screen flex flex-col transition-all duration-300 ease-in-out overflow-y-scroll shadow-sm",
        collapsed ? "w-16" : "w-64"
      )}
      style={{
        scrollbarWidth: "none",
      }}
    >
      {/* Header */}
      <div className="p-6">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-900 rounded-3xl flex items-center justify-center shadow-sm">
                <Home className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="text-base font-bold text-gray-900">MANUU</h2>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-3xl border border-gray-200"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* User Profile */}
      <div className="px-6 pb-6">
        <div className="bg-gray-50 rounded-3xl p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={
                  user?.profile_image ||
                  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
                }
                alt="profile"
                className="w-10 h-10 rounded-2xl object-cover border-2 border-white shadow-sm"
              />
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {user?.name || "Admin User"}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {user?.email || "admin@mmch.edu"}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-6 pb-6 space-y-2">
        <div className="space-y-2">
          {!collapsed && (
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-3 mb-3">
              Main Menu
            </p>
          )}
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Button
                key={index}
                variant="ghost"
                className={cn(
                  "w-full justify-start h-12 px-4 rounded-3xl transition-all duration-200",
                  collapsed && "justify-center px-0 w-12 h-12 mx-auto",
                  item.active
                    ? "bg-gray-900 text-white hover:bg-gray-800 shadow-sm border border-gray-900"
                    : "text-gray-700 hover:bg-gray-50 hover:text-gray-900 border border-transparent hover:border-gray-200"
                )}
                onClick={() => navigate(item.href)}
              >
                <Icon className={cn("h-5 w-5", !collapsed && "mr-3")} />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left font-medium">
                      {item.title}
                    </span>
                    {item.badge && (
                      <span className="ml-auto text-xs bg-red-500 text-white px-2 py-1 rounded-2xl">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Button>
            );
          })}
        </div>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-gray-200" />
          </div>
          {!collapsed && (
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-3 text-gray-500 font-medium tracking-wide">
                Quick Actions
              </span>
            </div>
          )}
        </div>

        {/* Bottom Menu Items */}
        <div className="space-y-2">
          {bottomMenuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Button
                key={index}
                variant="ghost"
                className={cn(
                  "w-full justify-start h-11 px-4 text-gray-700 hover:bg-gray-50 hover:text-gray-900 rounded-3xl border border-transparent hover:border-gray-200 transition-all duration-200",
                  collapsed && "justify-center px-0 w-11 h-11 mx-auto"
                )}
              >
                <Icon className={cn("h-4 w-4", !collapsed && "mr-3")} />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left font-medium">
                      {item.title}
                    </span>
                    {item.badge && (
                      <span className="ml-auto text-xs bg-red-500 text-white px-2 py-1 rounded-2xl">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Button>
            );
          })}
        </div>
      </nav>

      {/* Footer with Logout */}
      <div className="px-6 pb-6 border-t border-gray-200 pt-6">
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start h-11 px-4 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-3xl border border-transparent hover:border-red-200 transition-all duration-200 font-medium",
            collapsed && "justify-center px-0 w-11 h-11 mx-auto"
          )}
          onClick={handleLogout}
        >
          <LogOut className={cn("h-4 w-4", !collapsed && "mr-3")} />
          {!collapsed && <span>Logout</span>}
        </Button>

        {!collapsed && (
          <div className="mt-4 p-3 bg-gray-50 rounded-3xl border border-gray-200">
            <div className="text-xs text-gray-500 text-center space-y-1">
              <p className="font-medium">© 2025 Heena Kausar</p>
              <p className="text-gray-400">Version 1.0.0</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
