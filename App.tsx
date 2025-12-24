import { useState, useEffect, Suspense, lazy } from "react";
import { MainSidebar } from "./components/MainSidebar";
import { Topbar } from "./components/Topbar";
import { Login } from "./components/Login";
import { SignUp } from "./components/SignUp";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner@2.0.3";
import { supabase } from "./utils/supabase/client";
import {
  isDemoModeActive,
  getDemoUser,
  setDemoModeActive,
} from "./utils/demo-mode";

// Lazy load heavy components
const ParentDashboard = lazy(() =>
  import("./components/ParentDashboard").then((module) => ({
    default: module.ParentDashboard,
  })),
);
const StudentDashboard = lazy(() =>
  import("./components/StudentDashboard").then((module) => ({
    default: module.StudentDashboard,
  })),
);
const Users = lazy(() =>
  import("./components/Users").then((module) => ({
    default: module.Users,
  })),
);
const LatestNews = lazy(() =>
  import("./components/LatestNews").then((module) => ({
    default: module.LatestNews,
  })),
);
const FAQs = lazy(() =>
  import("./components/FAQs").then((module) => ({
    default: module.FAQs,
  })),
);
const Settings = lazy(() =>
  import("./components/Settings").then((module) => ({
    default: module.Settings,
  })),
);
const Chatbot = lazy(() => import("./components/Chatbot"));

type UserRole = "admin" | "student";
type AuthView = "login" | "signup";

interface User {
  email: string;
  role: UserRole;
  name: string;
  department: string;
  studentId?: string;
  year?: number;
  course?: string;
}

// Loading component
const ComponentLoader = () => (
  <div className="flex items-center justify-center p-8">
    <div className="text-center space-y-4">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
      <p className="text-sm text-muted-foreground">
        Loading...
      </p>
    </div>
  </div>
);

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState<AuthView>("login");
  const [activeView, setActiveView] = useState("dashboard");
  const [currentUser, setCurrentUser] = useState<User | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Initialize from localStorage or system preference
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)")
        .matches;
    }
    return false;
  });

  // Check for existing session on mount
  useEffect(() => {
    let authSubscription: any = null;

    const initializeAuth = async () => {
      // Check demo mode first - if active, skip Supabase entirely
      if (isDemoModeActive()) {
        const demoUser = getDemoUser();
        if (demoUser) {
          console.log("Demo mode active, restoring demo user");
          setCurrentUser(demoUser);
          setIsAuthenticated(true);
          setIsDemoMode(true);
          setIsLoading(false);
          return;
        } else {
          // Demo mode set but no user, clear it
          setDemoModeActive(false);
        }
      }

      // Only set up Supabase if not in demo mode
      try {
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) {
          console.error("Session check error:", error);
          setIsLoading(false);
          return;
        }

        if (session?.user) {
          const userData = session.user.user_metadata;
          if (
            userData.role === "admin" ||
            userData.role === "student"
          ) {
            const user: User = {
              email: session.user.email!,
              role: userData.role,
              name: userData.name,
              department: userData.department,
              ...(userData.role === "student" && {
                studentId: userData.studentId,
                year: userData.year,
                course: userData.course,
              }),
            };
            setCurrentUser(user);
            setIsAuthenticated(true);
          } else {
            // Sign out if not admin or student
            await supabase.auth.signOut().catch(console.error);
          }
        }

        // Set up auth state listener
        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange(
          async (event, session) => {
            try {
              if (event === "SIGNED_IN" && session?.user) {
                const userData = session.user.user_metadata;
                if (
                  userData.role === "admin" ||
                  userData.role === "student"
                ) {
                  const user: User = {
                    email: session.user.email!,
                    role: userData.role,
                    name: userData.name,
                    department: userData.department,
                    ...(userData.role === "student" && {
                      studentId: userData.studentId,
                      year: userData.year,
                      course: userData.course,
                    }),
                  };
                  setCurrentUser(user);
                  setIsAuthenticated(true);
                } else {
                  // Sign out if not admin or student
                  await supabase.auth
                    .signOut()
                    .catch(console.error);
                }
              } else if (event === "SIGNED_OUT") {
                setCurrentUser(null);
                setIsAuthenticated(false);
                setActiveView("dashboard");
                setAuthView("login");
                setIsDemoMode(false);
              }
            } catch (error) {
              console.error("Auth state change error:", error);
            }
          },
        );

        authSubscription = subscription;
      } catch (error) {
        console.error("Supabase initialization error:", error);
        // Silently fail and allow demo mode login
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();

    return () => {
      if (authSubscription) {
        try {
          authSubscription.unsubscribe();
        } catch (error) {
          console.error(
            "Error unsubscribing from auth changes:",
            error,
          );
        }
      }
    };
  }, []);

  const checkAuthSession = async () => {
    // This function is now merged into the useEffect above
    // Keeping it for compatibility but it's not called anymore
  };

  // Apply dark mode class to document and persist to localStorage
  useEffect(() => {
    try {
      if (isDarkMode) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
    } catch (error) {
      console.error("Error applying dark mode:", error);
    }
  }, [isDarkMode]);

  const handleLogin = (user: User, demoMode = false) => {
    // For fallback auth (demo mode), manually set the user state
    if (!currentUser || demoMode) {
      setCurrentUser(user);
      setIsAuthenticated(true);
      setActiveView("dashboard");
      setIsDemoMode(demoMode);
    }
    // For regular Supabase auth, state will be handled by the onAuthStateChange listener
    toast.success(`Welcome back, ${user.name}!`);
  };

  const handleSignUp = (user: User) => {
    // Auth state will be handled by the onAuthStateChange listener
    // Navigate to login after successful signup
    setAuthView("login");
    toast.success(
      "Account created successfully! Please sign in with your new credentials.",
    );
  };

  const handleLogout = async () => {
    try {
      if (isDemoMode) {
        // For demo mode, clear everything
        setDemoModeActive(false);
        setCurrentUser(null);
        setIsAuthenticated(false);
        setActiveView("dashboard");
        setAuthView("login");
        setIsDemoMode(false);
        toast.success("Signed out successfully");
      } else {
        // For Supabase auth, sign out normally
        await supabase.auth.signOut();
        toast.success("Signed out successfully");
      }
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Failed to sign out");
    }
  };

  const handleThemeToggle = () => {
    setIsDarkMode((prev) => !prev);
    // Add smooth transition
    document.documentElement.style.transition =
      "background-color 0.3s ease, color 0.3s ease";
    setTimeout(() => {
      document.documentElement.style.transition = "";
    }, 300);
  };

  // Show loading screen while checking auth
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <h2 className="text-2xl font-semibold text-foreground">
            Loading...
          </h2>
          <p className="text-muted-foreground">
            Checking authentication status...
          </p>
        </div>
      </div>
    );
  }

  // If not authenticated, show auth screens
  if (!isAuthenticated) {
    if (authView === "login") {
      return (
        <>
          <Login
            onLogin={handleLogin}
            onNavigateToSignUp={() => setAuthView("signup")}
            isDarkMode={isDarkMode}
            onThemeToggle={handleThemeToggle}
          />
          <Toaster
            position="top-right"
            theme={isDarkMode ? "dark" : "light"}
            richColors
          />
        </>
      );
    } else {
      return (
        <>
          <SignUp
            onSignUp={handleSignUp}
            onNavigateToLogin={() => setAuthView("login")}
            isDarkMode={isDarkMode}
            onThemeToggle={handleThemeToggle}
          />
          <Toaster
            position="top-right"
            theme={isDarkMode ? "dark" : "light"}
            richColors
          />
        </>
      );
    }
  }

  // If no current user, something went wrong
  if (!currentUser) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <h2 className="text-2xl font-semibold text-foreground">
            Loading Dashboard...
          </h2>
          <p className="text-muted-foreground">
            Please wait while we load your admin panel.
          </p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeView) {
      case "dashboard":
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              {currentUser.role === "admin" ? (
                <ParentDashboard onNavigate={setActiveView} />
              ) : (
                <StudentDashboard
                  userName={currentUser.name}
                  userDepartment={currentUser.department}
                  studentId={currentUser.studentId}
                  year={currentUser.year}
                  course={currentUser.course}
                  onNavigate={setActiveView}
                />
              )}
            </Suspense>
          </ErrorBoundary>
        );
      case "users":
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <Users />
            </Suspense>
          </ErrorBoundary>
        );
      case "news":
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <LatestNews />
            </Suspense>
          </ErrorBoundary>
        );
      case "faqs":
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <FAQs />
            </Suspense>
          </ErrorBoundary>
        );
      case "settings":
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <Settings userRole={currentUser.role} />
            </Suspense>
          </ErrorBoundary>
        );
      case "chatbot":
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <Chatbot />
            </Suspense>
          </ErrorBoundary>
        );
      case "assignments":
      case "hackathon":
      case "schedule":
      case "resources":
        return (
          <div className="p-6">
            <div className="text-center py-12 space-y-4">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto">
                <span className="text-4xl">🚀</span>
              </div>
              <h2 className="text-2xl font-semibold text-foreground">
                Coming Soon
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                This student feature is being developed. In the
                meantime, check out the AI Assistant to get help
                with hackathon questions!
              </p>
            </div>
          </div>
        );
      default:
        return (
          <div className="p-6">
            <div className="text-center py-12 space-y-4">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto">
                <span className="text-4xl">🚧</span>
              </div>
              <h2 className="text-2xl font-semibold text-foreground">
                Feature Coming Soon
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                This section is under development. Please check
                back later for exciting new features.
              </p>
            </div>
          </div>
        );
    }
  };

  const getPageTitle = () => {
    switch (activeView) {
      case "dashboard":
        return `Welcome to EduBot Portal`;
      case "users":
        return "Users Management";
      case "news":
        return "Latest News";
      case "faqs":
        return "FAQs Management";
      case "settings":
        return "System Settings";
      case "chatbot":
        return "AI Assistant";
      case "assignments":
        return "My Assignments";
      case "hackathon":
        return "Hackathon Portal";
      case "schedule":
        return "Academic Schedule";
      case "resources":
        return "Learning Resources";
      default:
        return "EduBot Portal";
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <MainSidebar
        activeItem={activeView}
        onItemClick={setActiveView}
        userRole={currentUser.role}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <Topbar
          title={getPageTitle()}
          userName={currentUser.name}
          userRole={currentUser.role}
          userDepartment={currentUser.department}
          isDarkMode={isDarkMode}
          isDemoMode={isDemoMode}
          onThemeToggle={handleThemeToggle}
          onLogout={handleLogout}
          onNavigateToSettings={() => setActiveView("settings")}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-background">
          <div className="min-h-full">{renderContent()}</div>
        </main>
      </div>

      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        theme={isDarkMode ? "dark" : "light"}
        richColors
        closeButton
        toastOptions={{
          duration: 4000,
          style: {
            background: isDarkMode
              ? "hsl(var(--card))"
              : "hsl(var(--card))",
            color: isDarkMode
              ? "hsl(var(--card-foreground))"
              : "hsl(var(--card-foreground))",
            border: "1px solid hsl(var(--border))",
          },
        }}
      />
    </div>
  );
}