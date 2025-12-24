import { Moon, Sun, LogOut, Settings as SettingsIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";

type UserRole = "admin" | "professor" | "student";

interface TopbarProps {
  title: string;
  userName?: string;
  userAvatar?: string;
  userRole: UserRole;
  userDepartment?: string;
  isDarkMode: boolean;
  isDemoMode?: boolean;
  onThemeToggle: () => void;
  onLogout: () => void;
  onNavigateToSettings?: () => void;
}

export function Topbar({ 
  title, 
  userName = "User", 
  userAvatar, 
  userRole,
  userDepartment = "",
  isDarkMode,
  isDemoMode = false,
  onThemeToggle,
  onLogout,
  onNavigateToSettings
}: TopbarProps) {
  return (
    <div className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 bg-card border-b border-border shadow-sm">
      {/* Left side - Welcome message for students, Title for admin */}
      <div className="flex items-center space-x-3 md:space-x-4">
        {userRole === 'student' ? (
          <>
            <div className="hidden md:block">
              <h1 className="text-lg md:text-xl">
                Welcome, <span className="font-semibold text-blue-600 dark:text-blue-400">{userName}</span>
              </h1>
            </div>
            <div className="md:hidden">
              <h1 className="text-base font-semibold text-blue-600 dark:text-blue-400">{userName}</h1>
            </div>
          </>
        ) : (
          <h1 className="text-lg md:text-xl font-semibold text-foreground">{title}</h1>
        )}
        {isDemoMode && (
          <Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900 dark:text-yellow-300 dark:border-yellow-700 text-xs hidden md:inline-flex">
            Demo Mode
          </Badge>
        )}
      </div>
      
      <div className="flex items-center space-x-2 md:space-x-3">
        {/* Theme Toggle */}
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onThemeToggle}
          className="h-9 w-9 p-0 rounded-full hover:bg-muted/80"
          title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDarkMode ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </Button>

        {/* Settings Button - Admin only */}
        {userRole === 'admin' && onNavigateToSettings && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onNavigateToSettings}
            className="h-9 w-9 p-0 rounded-full hover:bg-muted/80 hidden md:flex"
            title="Settings"
          >
            <SettingsIcon className="h-4 w-4" />
          </Button>
        )}

        {/* User Avatar for students */}
        {userRole === 'student' && (
          <div className="flex items-center space-x-2 pl-2 border-l border-border">
            <Avatar className="h-9 w-9">
              <AvatarImage src={userAvatar} alt={userName} />
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-sm">
                {userName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </div>
        )}

        {/* Logout Button */}
        <Button 
          variant="ghost" 
          size="sm"
          onClick={onLogout}
          className="h-9 px-3 rounded-full hover:bg-destructive/10 hover:text-destructive hidden md:flex"
          title="Sign out"
        >
          <LogOut className="h-4 w-4 mr-1" />
          <span className="text-sm">Logout</span>
        </Button>

        {/* Mobile Logout */}
        <Button 
          variant="ghost" 
          size="sm"
          onClick={onLogout}
          className="h-9 w-9 p-0 rounded-full hover:bg-destructive/10 hover:text-destructive md:hidden"
          title="Sign out"
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
