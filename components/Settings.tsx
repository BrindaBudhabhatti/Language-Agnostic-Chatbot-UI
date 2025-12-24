import { useState } from "react";
import { User, Bell, Shield, Zap, Save, Eye, EyeOff, Mail, MessageSquare, Smartphone, Users, Plus, Trash2, Moon, Sun } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { toast } from "sonner@2.0.3";

type UserRole = "admin" | "professor" | "student";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'super-admin' | 'admin' | 'moderator';
  status: 'active' | 'inactive';
  lastLogin: string;
  avatar?: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  conversationUpdates: boolean;
  systemAlerts: boolean;
  weeklyReports: boolean;
}

interface ProfileData {
  name: string;
  email: string;
  phone: string;
  department: string;
  bio: string;
}

interface SettingsProps {
  userRole: UserRole;
}

const mockAdminUsers: AdminUser[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@university.edu',
    role: 'super-admin',
    status: 'active',
    lastLogin: '2024-03-15T10:30:00Z'
  },
  {
    id: '2',
    name: 'John Doe',
    email: 'john.doe@university.edu',
    role: 'admin',
    status: 'active',
    lastLogin: '2024-03-14T16:45:00Z'
  },
  {
    id: '3',
    name: 'Sarah Wilson',
    email: 'sarah.wilson@university.edu',
    role: 'moderator',
    status: 'active',
    lastLogin: '2024-03-13T14:20:00Z'
  }
];

export function Settings({ userRole }: SettingsProps) {
  const [profileData, setProfileData] = useState<ProfileData>(() => {
    switch (userRole) {
      case "admin":
        return {
          name: 'Admin User',
          email: 'admin@university.edu',
          phone: '+91 9876543210',
          department: 'Administration',
          bio: 'University administrator managing student affairs and academic operations.'
        };
      case "professor":
        return {
          name: 'Prof. Sharma',
          email: 'sharma@university.edu',
          phone: '+91 9876543211',
          department: 'Computer Science',
          bio: 'Professor of Computer Science with 15 years of teaching experience.'
        };
      case "student":
        return {
          name: 'Student User',
          email: 'student@university.edu',
          phone: '+91 9876543212',
          department: 'Engineering',
          bio: 'Final year Computer Science student.'
        };
      default:
        return {
          name: 'User',
          email: 'user@university.edu',
          phone: '+91 9876543213',
          department: 'General',
          bio: ''
        };
    }
  });

  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    conversationUpdates: true,
    systemAlerts: true,
    weeklyReports: false
  });

  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(mockAdminUsers);
  const [showPassword, setShowPassword] = useState(false);
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'moderator' as const
  });
  const [integrations, setIntegrations] = useState({
    emailService: 'gmail',
    smsProvider: 'twilio',
    emailApiKey: '',
    smsApiKey: '',
    webhookUrl: ''
  });

  // Theme state
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleSaveProfile = () => {
    console.log('Saving profile:', profileData);
    toast.success('Profile updated successfully');
  };

  const handleSavePassword = () => {
    if (passwords.new !== passwords.confirm) {
      toast.error('New passwords do not match');
      return;
    }
    if (passwords.new.length < 8) {
      toast.error('Password must be at least 8 characters long');
      return;
    }
    console.log('Updating password');
    setPasswords({ current: '', new: '', confirm: '' });
    toast.success('Password updated successfully');
  };

  const handleSaveNotifications = () => {
    console.log('Saving notification settings:', notificationSettings);
    toast.success('Notification preferences updated');
  };

  const handleAddUser = () => {
    if (!newUser.name || !newUser.email) {
      toast.error('Please fill in all required fields');
      return;
    }

    const user: AdminUser = {
      id: Date.now().toString(),
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      status: 'active',
      lastLogin: new Date().toISOString()
    };

    setAdminUsers([...adminUsers, user]);
    setNewUser({ name: '', email: '', role: 'moderator' });
    setIsAddUserModalOpen(false);
    toast.success('User added successfully');
  };

  const handleDeleteUser = (userId: string) => {
    setAdminUsers(adminUsers.filter(user => user.id !== userId));
    toast.success('User deleted successfully');
  };

  const handleSaveIntegrations = () => {
    console.log('Saving integrations:', integrations);
    toast.success('Integration settings saved');
  };

  const handleThemeToggle = () => {
    setIsDarkMode(!isDarkMode);
    if (typeof document !== "undefined") {
      if (!isDarkMode) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
    toast.success(`Switched to ${!isDarkMode ? 'dark' : 'light'} mode`);
  };

  const getRoleBadge = (role: string) => {
    const colors = {
      'super-admin': 'bg-primary text-primary-foreground',
      'admin': 'bg-accent text-accent-foreground',
      'moderator': 'bg-secondary text-secondary-foreground'
    };

    return (
      <Badge className={colors[role as keyof typeof colors]}>
        {role.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
      </Badge>
    );
  };

  const formatLastLogin = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get available tabs based on user role
  const getAvailableTabs = () => {
    const tabs = [];
    
    // All roles can access profile and preferences
    tabs.push(
      <TabsTrigger key="profile" value="profile" className="flex items-center gap-2">
        <User className="h-4 w-4" />
        Profile
      </TabsTrigger>,
      <TabsTrigger key="preferences" value="preferences" className="flex items-center gap-2">
        <Bell className="h-4 w-4" />
        Preferences
      </TabsTrigger>
    );

    // Only admin can access user management
    if (userRole === "admin") {
      tabs.push(
        <TabsTrigger key="users" value="users" className="flex items-center gap-2">
          <Shield className="h-4 w-4" />
          User Management
        </TabsTrigger>
      );
    }

    return tabs;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Breadcrumbs */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#" onClick={() => {}}>Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Settings</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div>
        <h1>Settings</h1>
        <p className="text-muted-foreground">
          {userRole === "student" 
            ? "Manage your profile and preferences" 
            : "Manage your account settings and system preferences"}
        </p>
      </div>

      {/* Settings Tabs */}
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-3">
          {getAvailableTabs()}
        </TabsList>

        {/* Profile Settings */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src="/placeholder-avatar.jpg" />
                  <AvatarFallback className="text-lg">
                    {profileData.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" size="sm">Change Photo</Button>
                  <p className="text-sm text-muted-foreground mt-1">
                    JPG, GIF or PNG. Max size of 800K
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select value={profileData.department} onValueChange={(value) => setProfileData({ ...profileData, department: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {userRole === "admin" && (
                        <>
                          <SelectItem value="Administration">Administration</SelectItem>
                          <SelectItem value="Academic Affairs">Academic Affairs</SelectItem>
                          <SelectItem value="Student Affairs">Student Affairs</SelectItem>
                          <SelectItem value="IT Department">IT Department</SelectItem>
                        </>
                      )}
                      {userRole === "professor" && (
                        <>
                          <SelectItem value="Computer Science">Computer Science</SelectItem>
                          <SelectItem value="Mathematics">Mathematics</SelectItem>
                          <SelectItem value="Physics">Physics</SelectItem>
                          <SelectItem value="Chemistry">Chemistry</SelectItem>
                          <SelectItem value="Biology">Biology</SelectItem>
                        </>
                      )}
                      {userRole === "student" && (
                        <>
                          <SelectItem value="Engineering">Engineering</SelectItem>
                          <SelectItem value="Computer Science">Computer Science</SelectItem>
                          <SelectItem value="Business Administration">Business Administration</SelectItem>
                          <SelectItem value="Arts">Arts</SelectItem>
                          <SelectItem value="Science">Science</SelectItem>
                        </>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={profileData.bio}
                    onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                    rows={3}
                  />
                </div>
              </div>

              <Button onClick={handleSaveProfile}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <div className="relative">
                  <Input
                    id="current-password"
                    type={showPassword ? "text" : "password"}
                    value={passwords.current}
                    onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input
                    id="new-password"
                    type="password"
                    value={passwords.new}
                    onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    value={passwords.confirm}
                    onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                  />
                </div>
              </div>
              <Button onClick={handleSavePassword}>
                <Save className="h-4 w-4 mr-2" />
                Update Password
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences (Theme & General Settings) */}
        <TabsContent value="preferences" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Appearance & Theme</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {isDarkMode ? <Moon className="h-5 w-5 text-muted-foreground" /> : <Sun className="h-5 w-5 text-muted-foreground" />}
                  <div>
                    <Label className="text-base">Dark Mode</Label>
                    <p className="text-sm text-muted-foreground">Toggle between light and dark themes</p>
                  </div>
                </div>
                <Switch
                  checked={isDarkMode}
                  onCheckedChange={handleThemeToggle}
                />
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Language Preferences</h4>
                <div className="space-y-2">
                  <Label htmlFor="language">Interface Language</Label>
                  <Select defaultValue="english">
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="english">English</SelectItem>
                      <SelectItem value="hindi">हिंदी (Hindi)</SelectItem>
                      <SelectItem value="marathi">मराठी (Marathi)</SelectItem>
                      <SelectItem value="gujarati">ગુજરાતી (Gujarati)</SelectItem>
                      <SelectItem value="marwadi">मारवाड़ी (Marwadi)</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">
                    Choose your preferred language for the interface and AI assistant
                  </p>
                </div>
              </div>

            </CardContent>
          </Card>
        </TabsContent>



        {/* User Management - Only for admin */}
        {userRole === "admin" && (
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Admin Users</CardTitle>
                <Dialog open={isAddUserModalOpen} onOpenChange={setIsAddUserModalOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Add User
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Admin User</DialogTitle>
                      <DialogDescription>
                        Create a new administrator account with access to the university management system.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="user-name">Full Name</Label>
                        <Input
                          id="user-name"
                          value={newUser.name}
                          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                          placeholder="Enter full name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="user-email">Email Address</Label>
                        <Input
                          id="user-email"
                          type="email"
                          value={newUser.email}
                          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                          placeholder="Enter email address"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="user-role">Role</Label>
                        <Select value={newUser.role} onValueChange={(value: any) => setNewUser({ ...newUser, role: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="moderator">Moderator</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="super-admin">Super Admin</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={() => setIsAddUserModalOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handleAddUser}>Add User</Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-4 p-6">
                  {adminUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback>
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{user.name}</h4>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            {getRoleBadge(user.role)}
                            <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>
                              {user.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Last login</p>
                          <p className="text-sm">{formatLastLogin(user.lastLogin)}</p>
                        </div>
                        {user.role !== 'super-admin' && (
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete User</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete {user.name}? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeleteUser(user.id)}>
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {/* Integrations - Only for admin */}
        {userRole === "admin" && (
          <TabsContent value="integrations" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>External Integrations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email-service">Email Service</Label>
                    <Select value={integrations.emailService} onValueChange={(value) => setIntegrations({ ...integrations, emailService: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gmail">Gmail</SelectItem>
                        <SelectItem value="outlook">Outlook</SelectItem>
                        <SelectItem value="sendgrid">SendGrid</SelectItem>
                        <SelectItem value="mailgun">Mailgun</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sms-provider">SMS Provider</Label>
                    <Select value={integrations.smsProvider} onValueChange={(value) => setIntegrations({ ...integrations, smsProvider: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="twilio">Twilio</SelectItem>
                        <SelectItem value="nexmo">Nexmo</SelectItem>
                        <SelectItem value="plivo">Plivo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email-api">Email API Key</Label>
                    <Input
                      id="email-api"
                      type="password"
                      value={integrations.emailApiKey}
                      onChange={(e) => setIntegrations({ ...integrations, emailApiKey: e.target.value })}
                      placeholder="Enter API key"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sms-api">SMS API Key</Label>
                    <Input
                      id="sms-api"
                      type="password"
                      value={integrations.smsApiKey}
                      onChange={(e) => setIntegrations({ ...integrations, smsApiKey: e.target.value })}
                      placeholder="Enter API key"
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="webhook-url">Webhook URL</Label>
                    <Input
                      id="webhook-url"
                      value={integrations.webhookUrl}
                      onChange={(e) => setIntegrations({ ...integrations, webhookUrl: e.target.value })}
                      placeholder="https://your-domain.com/webhook"
                    />
                  </div>
                </div>

                <Button onClick={handleSaveIntegrations}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Integration Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}