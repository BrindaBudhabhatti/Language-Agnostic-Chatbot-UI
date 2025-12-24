import { useState } from "react";
import { 
  Home, 
  Users, 
  Newspaper,
  HelpCircle,
  MessageSquare, 
  Settings, 
  ChevronLeft,
  ChevronRight,
  Bot,
  Menu,
  X
} from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "./ui/utils";

type UserRole = "admin" | "student";

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ElementType;
  active?: boolean;
  badge?: string;
  roles: UserRole[];
}

interface MainSidebarProps {
  activeItem?: string;
  onItemClick?: (itemId: string) => void;
  userRole: UserRole;
}

const sidebarItems: SidebarItem[] = [
  // Student items - simplified
  { id: "dashboard", label: "Home", icon: Home, roles: ["student"] },
  { id: "chatbot", label: "AI Assistant", icon: MessageSquare, roles: ["student"] },
  { id: "news", label: "Latest News", icon: Newspaper, roles: ["student"] },
  
  // Admin items
  { id: "dashboard", label: "Dashboard", icon: Home, roles: ["admin"] },
  { id: "users", label: "Users", icon: Users, roles: ["admin"] },
  { id: "news", label: "Latest News", icon: Newspaper, roles: ["admin"] },
  { id: "faqs", label: "FAQs", icon: HelpCircle, roles: ["admin"] },
  { id: "chatbot", label: "AI Assistant", icon: MessageSquare, roles: ["admin"] },
  { id: "settings", label: "Settings", icon: Settings, roles: ["admin"] },
];

export function MainSidebar({ activeItem = "dashboard", onItemClick, userRole }: MainSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Filter sidebar items based on user role
  const visibleItems = sidebarItems.filter(item => item.roles.includes(userRole));

  const SidebarContent = () => (
    <>
      {/* Header */}
      <div className="p-6 border-b border-border/50 flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-11 h-11 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Bot className="h-6 w-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-card animate-pulse"></div>
            </div>
            <div>
              <h2 className="font-bold text-foreground">EduBot</h2>
              <p className="text-xs text-muted-foreground">
                Campus Portal
              </p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8 p-0 hover:bg-muted/50 rounded-lg transition-all duration-200 hidden md:flex"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setMobileOpen(false)}
          className="h-8 w-8 p-0 hover:bg-muted/50 rounded-lg transition-all duration-200 md:hidden"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-2">
          {!collapsed && (
            <div className="px-3 py-2">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {userRole === 'admin' ? 'ADMIN PANEL' : 'MENU'}
              </h3>
            </div>
          )}
          {visibleItems.map((item) => (
            <Button
              key={item.id}
              variant={activeItem === item.id ? "secondary" : "ghost"}
              size="sm"
              className={cn(
                "w-full justify-start h-11 transition-all duration-200 group relative",
                collapsed ? "px-3" : "px-4",
                activeItem === item.id 
                  ? "bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-800/50 shadow-sm" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60 hover:shadow-sm"
              )}
              onClick={() => {
                onItemClick?.(item.id);
                setMobileOpen(false);
              }}
            >
              <item.icon className={cn(
                "h-5 w-5 shrink-0 transition-colors duration-200",
                !collapsed && "mr-3",
                activeItem === item.id 
                  ? "text-blue-600 dark:text-blue-400" 
                  : "text-muted-foreground group-hover:text-foreground"
              )} />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left font-medium">{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 text-blue-700 dark:text-blue-300 text-xs rounded-full px-2.5 py-1 font-semibold shadow-sm">
                      {item.badge}
                    </span>
                  )}
                  {activeItem === item.id && (
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-7 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-l-full"></div>
                  )}
                </>
              )}
            </Button>
          ))}
        </div>
      </nav>

      {/* Footer - only for admin */}
      {!collapsed && userRole === 'admin' && (
        <div className="p-4 border-t border-border/50">
          <div className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20 p-3 rounded-xl border border-emerald-200/50 dark:border-emerald-800/50">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">
                Administrator
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={cn(
        "hidden md:flex bg-card border-r border-border/50 transition-all duration-300 flex-col shadow-lg",
        collapsed ? "w-20" : "w-72"
      )}>
        <SidebarContent />
      </div>

      {/* Mobile Menu Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 md:hidden h-10 w-10 p-0 shadow-lg"
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div className={cn(
        "fixed top-0 left-0 h-full w-72 bg-card shadow-2xl z-50 transform transition-transform duration-300 md:hidden flex flex-col",
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <SidebarContent />
      </div>
    </>
  );
}
