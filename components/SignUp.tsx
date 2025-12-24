import { useState } from "react";
import { Eye, EyeOff, Bot, Mail, Lock, User, Building2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Alert, AlertDescription } from "./ui/alert";
import { toast } from "sonner@2.0.3";
import { authAPI } from "../utils/api";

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

interface CurrentUser {
  email: string;
  role: "admin" | "student";
  name: string;
  department: string;
}

interface SignUpProps {
  onSignUp: (user: User) => void;
  onNavigateToLogin: () => void;
  isDarkMode: boolean;
  onThemeToggle: () => void;
  currentUser?: CurrentUser; // Optional: if provided, admin is creating a student account
}

export function SignUp({ onSignUp, onNavigateToLogin, isDarkMode, onThemeToggle, currentUser }: SignUpProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    department: "",
    studentId: "",
    year: "",
    course: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Detect if admin is creating this account
  const isAdminCreating = currentUser?.role === 'admin';

  // Role detection: if admin is creating, it's a student; otherwise detect from email
  const detectRole = (email: string): UserRole => {
    if (isAdminCreating) {
      return 'student'; // Admin is creating a student account
    }
    // For self-signup, detect based on email domain
    if (email.includes('@student.edu')) {
      return 'student';
    }
    return 'admin'; // Default to admin for other domains
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    const detectedRole = detectRole(formData.email);

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Full name must be at least 2 characters";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!formData.email.includes("@") || !formData.email.includes(".")) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters long";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.department.trim()) {
      newErrors.department = "Department is required";
    }

    // Validate student-specific fields if creating a student
    if (detectedRole === 'student' || isAdminCreating) {
      if (!formData.studentId.trim()) {
        newErrors.studentId = "Student ID is required";
      }
      if (!formData.year) {
        newErrors.year = "Year is required";
      }
      if (!formData.course.trim()) {
        newErrors.course = "Course is required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error("Please fix the errors before continuing");
      return;
    }

    setIsLoading(true);

    try {
      const detectedRole = detectRole(formData.email);
      
      // Create account using Supabase
      const signUpData: any = {
        email: formData.email.toLowerCase(),
        password: formData.password,
        name: formData.fullName,
        department: formData.department,
        role: detectedRole
      };

      // Add student-specific fields if creating a student
      if (detectedRole === 'student') {
        signUpData.studentId = formData.studentId;
        signUpData.year = parseInt(formData.year);
        signUpData.course = formData.course;
      }

      await authAPI.signUp(signUpData);
      
      const newUser: User = {
        email: formData.email,
        role: detectedRole,
        name: formData.fullName,
        department: formData.department,
        ...(detectedRole === 'student' && {
          studentId: formData.studentId,
          year: parseInt(formData.year),
          course: formData.course
        })
      };

      if (isAdminCreating) {
        toast.success(`Student account created successfully for ${formData.fullName}!`);
      } else {
        toast.success("Account created successfully! You can now sign in.");
      }
      onSignUp(newUser);
    } catch (error: any) {
      console.error("Sign up error:", error);
      const errorMessage = error.message || "Account creation failed";
      
      if (errorMessage.includes("already registered")) {
        setErrors({ email: "An account with this email already exists" });
        toast.error("Email already registered");
      } else if (errorMessage.includes("password")) {
        setErrors({ password: "Password does not meet requirements" });
        toast.error("Password requirements not met");
      } else {
        toast.error("Failed to create account. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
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
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {isAdminCreating ? 'Add New Student' : 'Create Account'}
          </h1>
          <p className="text-muted-foreground">
            {isAdminCreating 
              ? `Creating student account as ${currentUser.name}` 
              : 'Join the EduBot platform today'}
          </p>
        </div>

        {/* Sign Up Card */}
        <Card className="shadow-2xl border-0 bg-card/95 backdrop-blur-sm">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-2xl text-center">
              {isAdminCreating ? 'Student Information' : 'Get Started'}
            </CardTitle>
            <CardDescription className="text-center">
              {isAdminCreating 
                ? 'Enter the student details to create their account'
                : 'Create your account to access the dashboard'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name Field */}
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                    className="pl-10"
                    disabled={isLoading}
                  />
                </div>
                {errors.fullName && (
                  <Alert className="py-2 border-destructive/50">
                    <AlertDescription className="text-sm text-destructive">
                      {errors.fullName}
                    </AlertDescription>
                  </Alert>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="pl-10"
                    disabled={isLoading}
                  />
                </div>
                {errors.email && (
                  <Alert className="py-2 border-destructive/50">
                    <AlertDescription className="text-sm text-destructive">
                      {errors.email}
                    </AlertDescription>
                  </Alert>
                )}
                {formData.email && (
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium">Auto-detected role:</span> {detectRole(formData.email).charAt(0).toUpperCase() + detectRole(formData.email).slice(1)}
                  </div>
                )}
              </div>

              {/* Department Field */}
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                  <Select 
                    value={formData.department} 
                    onValueChange={(value) => handleInputChange("department", value)}
                    disabled={isLoading}
                  >
                    <SelectTrigger className="pl-10">
                      <SelectValue placeholder="Select your department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Computer Science">Computer Science</SelectItem>
                      <SelectItem value="Mathematics">Mathematics</SelectItem>
                      <SelectItem value="Physics">Physics</SelectItem>
                      <SelectItem value="Chemistry">Chemistry</SelectItem>
                      <SelectItem value="Biology">Biology</SelectItem>
                      <SelectItem value="Engineering">Engineering</SelectItem>
                      <SelectItem value="Business Administration">Business Administration</SelectItem>
                      <SelectItem value="Arts">Arts</SelectItem>
                      <SelectItem value="Administration">Administration</SelectItem>
                      <SelectItem value="Academic Affairs">Academic Affairs</SelectItem>
                      <SelectItem value="Student Affairs">Student Affairs</SelectItem>
                      <SelectItem value="IT Department">IT Department</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {errors.department && (
                  <Alert className="py-2 border-destructive/50">
                    <AlertDescription className="text-sm text-destructive">
                      {errors.department}
                    </AlertDescription>
                  </Alert>
                )}
              </div>

              {/* Student-specific fields - Show if admin is creating or email is student */}
              {(detectRole(formData.email) === 'student' || isAdminCreating) && (
                <>
                  {/* Student ID Field */}
                  <div className="space-y-2">
                    <Label htmlFor="studentId">Student ID</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="studentId"
                        type="text"
                        placeholder="Enter student ID (e.g., CS2023001)"
                        value={formData.studentId}
                        onChange={(e) => handleInputChange("studentId", e.target.value)}
                        className="pl-10"
                        disabled={isLoading}
                      />
                    </div>
                    {errors.studentId && (
                      <Alert className="py-2 border-destructive/50">
                        <AlertDescription className="text-sm text-destructive">
                          {errors.studentId}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>

                  {/* Year Field */}
                  <div className="space-y-2">
                    <Label htmlFor="year">Year</Label>
                    <Select 
                      value={formData.year} 
                      onValueChange={(value) => handleInputChange("year", value)}
                      disabled={isLoading}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select year" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1st Year</SelectItem>
                        <SelectItem value="2">2nd Year</SelectItem>
                        <SelectItem value="3">3rd Year</SelectItem>
                        <SelectItem value="4">4th Year</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.year && (
                      <Alert className="py-2 border-destructive/50">
                        <AlertDescription className="text-sm text-destructive">
                          {errors.year}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>

                  {/* Course Field */}
                  <div className="space-y-2">
                    <Label htmlFor="course">Course</Label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="course"
                        type="text"
                        placeholder="Enter course (e.g., B.Tech Computer Science)"
                        value={formData.course}
                        onChange={(e) => handleInputChange("course", e.target.value)}
                        className="pl-10"
                        disabled={isLoading}
                      />
                    </div>
                    {errors.course && (
                      <Alert className="py-2 border-destructive/50">
                        <AlertDescription className="text-sm text-destructive">
                          {errors.course}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                </>
              )}

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    className="pl-10 pr-10"
                    disabled={isLoading}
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
                {errors.password && (
                  <Alert className="py-2 border-destructive/50">
                    <AlertDescription className="text-sm text-destructive">
                      {errors.password}
                    </AlertDescription>
                  </Alert>
                )}
              </div>

              {/* Confirm Password Field */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                    className="pl-10 pr-10"
                    disabled={isLoading}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    disabled={isLoading}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                {errors.confirmPassword && (
                  <Alert className="py-2 border-destructive/50">
                    <AlertDescription className="text-sm text-destructive">
                      {errors.confirmPassword}
                    </AlertDescription>
                  </Alert>
                )}
              </div>

              {/* Sign Up Button */}
              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>

            {/* Access Note */}
            {!isAdminCreating && (
              <div className="bg-muted/50 p-3 rounded-lg border border-dashed border-border">
                <p className="text-xs text-muted-foreground mb-2 font-medium">
                  {detectRole(formData.email) === 'student' ? 'Student Access:' : 'Administrator Access:'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {detectRole(formData.email) === 'student' 
                    ? 'Student accounts get access to AI Assistant, campus news, and academic resources.'
                    : 'Administrator accounts have full access to manage users, news, FAQs, and system settings.'}
                </p>
              </div>
            )}
            
            {isAdminCreating && (
              <div className="bg-primary/10 p-3 rounded-lg border border-primary/20">
                <p className="text-xs text-primary mb-1 font-medium">👤 Admin Mode Active</p>
                <p className="text-xs text-muted-foreground">
                  You are creating a student account. The student will receive login credentials to access the platform.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Login Link - Hide when admin is creating student account */}
        {!isAdminCreating && (
          <div className="text-center mt-6">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Button
                variant="link"
                className="text-primary hover:text-primary/80 p-0 h-auto"
                onClick={onNavigateToLogin}
              >
                Sign In
              </Button>
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-xs text-muted-foreground">
          <p>© 2024 Government of Rajasthan. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}