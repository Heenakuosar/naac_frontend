import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom'
import { logout } from '@/redux/slices/authSlice'
import { Button } from '@/components/ui/button'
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
  Notebook
} from 'lucide-react'
import { cn } from '@/lib/utils'

const Sidebar = () => {
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth);
  const location = useLocation()
  const dispatch = useDispatch()
  const [collapsed, setCollapsed] = useState(false)

  const isActive = (path) => {
    return location.pathname === path
  }
  const menuItems = [
    {
      title: 'Dashboard',
      icon: LayoutDashboard,
      href: '/dashboard',
      active: isActive('/dashboard')
    },
    {
      title: 'Faculty',
      icon: GraduationCap,
      href: '/dashboard/faculty',
      active: isActive('/dashboard/faculty')
    },
    // {
    //   title: 'Non-Teaching Staff',
    //   icon: GraduationCap,
    //   href: '/dashboard/non-teaching-staff',
    //   active: isActive('/dashboard/non-teaching-staff')
    // },
    {
      title: 'Contact Us',
      icon: Calendar,
      href: '/dashboard/contact',
      active: isActive('/dashboard/contact')
    },
    {
      title: 'Admission Enquiry',
      icon: BarChart3,
      href: '/dashboard/admission-enquiry',
      active: isActive('/dashboard/admission-enquiry')
    },
    {
      title: 'Notices',
      icon: Notebook,
      href: '/dashboard/notices',
      active: isActive('/dashboard/notices')
    },
    {
      title: 'Testimonials',
      icon: Notebook,
      href: '/dashboard/testimonials',
      active: isActive('/dashboard/testimonials')
    },
  ]

  const bottomMenuItems = [
    {
      title: 'Notifications',
      icon: Bell,
      href: '/notifications',
      badge: '3'
    },
    {
      title: 'Settings',
      icon: Settings,
      href: '/settings'
    },
    {
      title: 'Help & Support',
      icon: HelpCircle,
      href: '/help'
    }
  ]

  const handleLogout = () => {
    dispatch(logout());
    localStorage.clear();
    navigate('/login');
  }

  return (
    <div className={cn(
      " bg-sidebar border-r border-sidebar-border h-screen flex flex-col transition-all duration-300 ease-in-out overflow-y-scroll" ,
      collapsed ? "w-16" : "w-64"
    )} style={{
      scrollbarWidth:"none"
    }}>
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Home className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-sidebar-foreground">MMCH</h2>
                <p className="text-xs text-sidebar-foreground/60">Medical College</p>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-sidebar-foreground hover:bg-sidebar-accent"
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
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img 
              src={user?.profile_image || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'} 
              alt="profile" 
              className="w-10 h-10 rounded-full object-cover border-2 border-sidebar-border" 
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-sidebar"></div>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {user?.name || 'Admin User'}
              </p>
              <p className="text-xs text-sidebar-foreground/60 truncate">
                {user?.email || 'admin@mmch.edu'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <div className="space-y-1">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            return (
              <Button
                key={index}
                variant={item.active ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start h-10 px-3",
                  collapsed && "justify-center px-0",
                  item.active 
                    ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90" 
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
                onClick={() => navigate(item.href)}
              >
                <Icon className={cn("h-4 w-4", !collapsed && "mr-3")} />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{item.title}</span>
                    {item.badge && (
                      <span className="ml-auto text-xs bg-sidebar-accent text-sidebar-accent-foreground px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Button>
            )
          })}
        </div>

        {/* Divider */}
        <div className="border-t border-sidebar-border my-4"></div>

        {/* Bottom Menu Items */}
        <div className="space-y-1">
          {bottomMenuItems.map((item, index) => {
            const Icon = item.icon
            return (
              <Button
                key={index}
                variant="ghost"
                className={cn(
                  "w-full justify-start h-10 px-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  collapsed && "justify-center px-0"
                )}
              >
                <Icon className={cn("h-4 w-4", !collapsed && "mr-3")} />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{item.title}</span>
                    {item.badge && (
                      <span className="ml-auto text-xs bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Button>
            )
          })}
        </div>
      </nav>

      {/* Footer with Logout */}
      <div className="p-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start h-10 px-3 text-sidebar-foreground hover:bg-destructive/10 hover:text-destructive",
            collapsed && "justify-center px-0"
          )}
          onClick={handleLogout}
        >
          <LogOut className={cn("h-4 w-4", !collapsed && "mr-3")} />
          {!collapsed && <span>Logout</span>}
        </Button>
        
        {!collapsed && (
          <div className="mt-3 text-xs text-sidebar-foreground/40 text-center">
            <p>© 2025 Heena Kausar</p>
            <p>v1.0.0</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Sidebar
