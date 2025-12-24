import { useState, useEffect } from "react";
import { Eye, EyeOff, Bot, Mail, Lock, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Alert, AlertDescription } from "./ui/alert";
import { toast } from "sonner@2.0.3";
import { supabase } from "../utils/supabase/client";
import { healthAPI } from "../utils/api";
import { checkFallbackAuth } from "../utils/fallback-auth";
import { setDemoModeActive, setDemoUser } from "../utils/demo-mode";

type UserRole = "admin" | "student";

interface User {
  email: string;
  role: UserRole;
  name: string;
  department: string;
  studentId?: string;
  year?: number;
  course?: string;
}

interface LoginProps {
  onLogin: (user: User, demoMode?: boolean) => void;
  onNavigateToSignUp: () => void;
  isDarkMode: boolean;
  onThemeToggle: () => void;
}

type ErrorType = "invalid_credentials" | "account_not_found" | "network_error" | "validation_error";

export function Login({ onLogin, onNavigateToSignUp, isDarkMode, onThemeToggle }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<{ type: ErrorType; message: string } | null>(null);
  const [serverStatus, setServerStatus] = useState<string | null>(null);
  const [isCreatingUsers, setIsCreatingUsers] = useState(false);
  const [showDemoAccounts, setShowDemoAccounts] = useState(false);

  // Check server health on component mount
  useEffect(() => {
    checkServerHealth();
  }, []);

  const checkServerHealth = async () => {
    try {
      const health = await healthAPI.check();
      
      // Check if we're in demo mode based on the response
      if (health.mode === 'demo') {
        setServerStatus("demo");
        console.log("Running in demo mode");
      } else {
        setServerStatus("connected");
        console.log("Server health:", health);
      }
      
      // Also check server status and create demo users if needed (only if not in demo mode)
      if (health.mode !== 'demo') {
        try {
          const status = await healthAPI.getStatus();
          console.log("Server status:", status);
          
          // If no auth users exist, create demo users
          if (status.data && status.data.authUsers === 0) {
            console.log("No auth users found, creating demo users...");
            await healthAPI.createDemoUsers();
            console.log("Demo users created");
          }
        } catch (statusError) {
          console.log("Status check failed:", statusError);
        }
      }
    } catch (error) {
      // Error is already handled in healthAPI.check(), so just set status
      console.log("Server not available, demo mode will be used");
      setServerStatus("demo");
    }
  };

  const validateForm = () => {
    if (!email) {
      setError({ type: "validation_error", message: "Email address is required" });
      return false;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setError({ type: "validation_error", message: "Please enter a valid email address" });
      return false;
    }
    if (!password) {
      setError({ type: "validation_error", message: "Password is required" });
      return false;
    }
    if (password.length < 6) {
      setError({ type: "validation_error", message: "Password must be at least 6 characters long" });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Don't block login even if server status check is pending
      // Demo mode will handle offline scenarios

      // Sign in with Supabase
      const { data: { session }, error } = await supabase.auth.signInWithPassword({
        email: email.toLowerCase(),
        password: password,
      });

      if (error) {
        // If it's invalid credentials, try fallback auth first
        if (error.message.includes("Invalid login credentials")) {
          console.log("Supabase auth failed, trying fallback authentication...");
          
          const fallbackUser = checkFallbackAuth(email, password);
          if (fallbackUser) {
            console.log("Fallback authentication successful");
            const user: User = {
              email: fallbackUser.email,
              role: fallbackUser.role,
              name: fallbackUser.name,
              department: fallbackUser.department,
              ...(fallbackUser.role === 'student' && {
                studentId: fallbackUser.studentId,
                year: fallbackUser.year,
                course: fallbackUser.course
              })
            };
            
            // Set demo mode
            setDemoModeActive(true);
            setDemoUser(user);
            
            toast.success(`Welcome back, ${user.name}! (Demo Mode)`);
            onLogin(user, true);
            setIsLoading(false);
            return;
          }
          
          // Log the error for debugging but don't show scary messages
          console.log("Authentication attempt:", email, "- checking if demo account...");
          
          // If fallback auth also fails, try to create demo users
          const isDemoAccount = email === "admin@rajasthan.gov.in" || 
                               email === "director@university.edu" ||
                               email.includes("@student.edu");
          
          if (isDemoAccount) {
            try {
              console.log("Demo account login failed, ensuring demo users are available...");
              await healthAPI.createDemoUsers();
              toast.info("Demo mode is active. Please try logging in again.");
              setError({ 
                type: "invalid_credentials", 
                message: "Demo accounts are ready. Please try logging in again with the same credentials." 
              });
            } catch (createError) {
              // Error is already handled, just show the message
              console.log("Demo users check handled:", createError);
              setError({ 
                type: "invalid_credentials", 
                message: "Demo mode is active. Please check your credentials and try again." 
              });
            }
          } else {
            setError({ 
              type: "invalid_credentials", 
              message: "Invalid email or password. Please check your credentials or try the demo accounts below." 
            });
            toast.error("Invalid credentials");
          }
        } else if (error.message.includes("Email not confirmed")) {
          setError({ 
            type: "account_not_found", 
            message: "Please confirm your email address before signing in." 
          });
          toast.error("Email not confirmed");
          console.log("Email not confirmed for:", email);
        } else if (error.message.includes("Email rate limit exceeded")) {
          setError({ 
            type: "network_error", 
            message: "Too many login attempts. Please wait a moment and try again." 
          });
          toast.error("Rate limited - please wait");
          console.log("Rate limit exceeded for:", email);
        } else {
          setError({ 
            type: "network_error", 
            message: `Sign in failed: ${error.message}. Try the demo accounts below.` 
          });
          toast.error("Sign in failed");
          console.log("Authentication error:", error.message);
        }
        setIsLoading(false);
        return;
      }

      if (session?.user) {
        const userData = session.user.user_metadata;
        
        // Allow admin and student users
        if (userData.role !== "admin" && userData.role !== "student") {
          await supabase.auth.signOut();
          setError({ 
            type: "invalid_credentials", 
            message: "Access denied. Only administrators and students can access this system." 
          });
          toast.error("Access denied");
          setIsLoading(false);
          return;
        }

        const user: User = {
          email: session.user.email!,
          role: userData.role,
          name: userData.name,
          department: userData.department,
          ...(userData.role === 'student' && {
            studentId: userData.studentId,
            year: userData.year,
            course: userData.course
          })
        };

        toast.success(`Welcome back, ${user.name}!`);
        onLogin(user);
      }
    } catch (error) {
      console.error("Login error:", error);
      setError({ 
        type: "network_error", 
        message: "Unable to connect to the server. Please try again later." 
      });
      toast.error("Connection error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      toast.error("Please enter your email address first");
      return;
    }
    
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin,
      });
      
      if (error) {
        toast.error("Failed to send password reset email");
        return;
      }
      
      toast.success("Password reset instructions sent to your email!");
    } catch (error) {
      console.error("Password reset error:", error);
      toast.error("Failed to send password reset email");
    }
  };

  const handleCreateDemoUsers = async () => {
    setIsCreatingUsers(true);
    try {
      const result = await healthAPI.createDemoUsers();
      if (result.success) {
        toast.success(result.message || "Demo users are available! You can now log in.");
        setError(null);
      } else {
        toast.info("Demo mode is active - demo accounts are already available");
      }
    } catch (error) {
      // Error is already handled in healthAPI, just show info
      console.log("Demo users creation handled:", error);
      toast.info("Demo mode is active - you can use demo credentials to log in");
    } finally {
      setIsCreatingUsers(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="w-full max-w-md relative z-10">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-4 shadow-lg">
            <Bot className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">EduBot Portal</h1>
          <p className="text-muted-foreground">
            Government of Rajasthan Education Platform
          </p>
          {serverStatus === "demo" && (
            <div className="mt-2 text-xs text-amber-600 dark:text-amber-400 flex items-center justify-center gap-1">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
              Demo Mode Active
            </div>
          )}
          {serverStatus === "connected" && (
            <div className="mt-2 text-xs text-green-600 dark:text-green-400 flex items-center justify-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Server Connected
            </div>
          )}
        </div>

        {/* Login Card */}
        <Card className="shadow-2xl border-0 bg-card/95 backdrop-blur-sm">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-2xl text-center">Welcome Back</CardTitle>
            <CardDescription className="text-center">
              Sign in to access your dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert className="border-destructive/50">
                <AlertCircle className="h-4 w-4 text-destructive" />
                <AlertDescription>
                  {error.message}
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    disabled={isLoading}
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    disabled={isLoading}
                    autoComplete="current-password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            {/* Forgot Password */}
            <div className="text-center">
              <Button
                variant="link"
                className="text-sm text-primary hover:text-primary/80 p-0"
                onClick={handleForgotPassword}
                disabled={isLoading}
              >
                Forgot your password?
              </Button>
            </div>

            {/* Setup Demo Users Button - Only show if there's an error */}
            {error && error.type === "invalid_credentials" && (
              <div className="text-center pt-2 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCreateDemoUsers}
                  disabled={isLoading || isCreatingUsers}
                  className="text-xs"
                >
                  {isCreatingUsers ? "Setting up..." : "Setup Demo Users"}
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  Click if demo accounts don't work
                </p>
              </div>
            )}

            {/* Demo Credentials - Only for Admins/Professors */}
            {!showDemoAccounts ? (
              <div className="text-center pt-2 border-t border-border">
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => setShowDemoAccounts(true)}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  Admin/Professor? View demo accounts →
                </Button>
              </div>
            ) : (
              <div className="bg-muted/50 p-3 rounded-lg border border-dashed border-border space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                    <p className="text-xs font-medium text-foreground">Demo Accounts (Testing Only)</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowDemoAccounts(false)}
                    className="h-6 px-2 text-xs"
                  >
                    Hide
                  </Button>
                </div>
                {/* Admin Accounts */}
                <div>
                  <p className="text-xs text-muted-foreground mb-2 font-medium">Admin Accounts:</p>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span><strong>Admin:</strong> admin@rajasthan.gov.in / admin123</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2 text-xs"
                        onClick={() => {
                          setEmail("admin@rajasthan.gov.in");
                          setPassword("admin123");
                        }}
                        disabled={isLoading}
                      >
                        Use
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span><strong>Director:</strong> director@university.edu / admin123</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2 text-xs"
                        onClick={() => {
                          setEmail("director@university.edu");
                          setPassword("admin123");
                        }}
                        disabled={isLoading}
                      >
                        Use
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Student Accounts */}
                <div className="border-t border-border pt-2">
                  <p className="text-xs text-muted-foreground mb-2 font-medium">Student Accounts:</p>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span><strong>CS Student:</strong> aarav.sharma@student.edu / student123</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2 text-xs"
                        onClick={() => {
                          setEmail("aarav.sharma@student.edu");
                          setPassword("student123");
                        }}
                        disabled={isLoading}
                      >
                        Use
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span><strong>IT Student:</strong> priya.gupta@student.edu / student123</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2 text-xs"
                        onClick={() => {
                          setEmail("priya.gupta@student.edu");
                          setPassword("student123");
                        }}
                        disabled={isLoading}
                      >
                        Use
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span><strong>Mech Student:</strong> rohit.verma@student.edu / student123</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2 text-xs"
                        onClick={() => {
                          setEmail("rohit.verma@student.edu");
                          setPassword("student123");
                        }}
                        disabled={isLoading}
                      >
                        Use
                      </Button>
                    </div>
                  </div>
                </div>
                
                <p className="text-xs text-muted-foreground mt-2 pt-2 border-t border-border/50">
                  💡 Click "Use" to auto-fill credentials. These accounts are for testing purposes only.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sign Up Link */}
        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Button
              variant="link"
              className="text-primary hover:text-primary/80 p-0 h-auto"
              onClick={onNavigateToSignUp}
            >
              Create Account
            </Button>
          </p>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-xs text-muted-foreground">
          <p>© 2024 Government of Rajasthan. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}