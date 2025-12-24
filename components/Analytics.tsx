import { useState } from "react";
import { Users, GraduationCap, MessageCircle, Bell, TrendingUp, Calendar, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { KpiCard } from "./KpiCard";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Skeleton } from "./ui/skeleton";

interface ActivityLog {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  type: 'professor' | 'student' | 'admin';
  avatar?: string;
}

interface ConversationData {
  month: string;
  conversations: number;
  resolved: number;
}

interface DepartmentData {
  department: string;
  professors: number;
  students: number;
}

interface StatusData {
  status: string;
  count: number;
  color: string;
}

const mockActivityLogs: ActivityLog[] = [
  {
    id: '1',
    user: 'Dr. Rajesh Kumar',
    action: 'Updated office hours',
    timestamp: '2024-03-15T10:30:00Z',
    type: 'professor'
  },
  {
    id: '2',
    user: 'Priya Sharma',
    action: 'Submitted assignment',
    timestamp: '2024-03-15T10:15:00Z',
    type: 'student'
  },
  {
    id: '3',
    user: 'Admin User',
    action: 'Sent announcement to CS department',
    timestamp: '2024-03-15T10:00:00Z',
    type: 'admin'
  },
  {
    id: '4',
    user: 'Prof. Sunita Sharma',
    action: 'Created new course schedule',
    timestamp: '2024-03-15T09:45:00Z',
    type: 'professor'
  },
  {
    id: '5',
    user: 'Ravi Kumar',
    action: 'Enrolled in new course',
    timestamp: '2024-03-15T09:30:00Z',
    type: 'student'
  }
];

const conversationData: ConversationData[] = [
  { month: 'Jan', conversations: 45, resolved: 40 },
  { month: 'Feb', conversations: 52, resolved: 48 },
  { month: 'Mar', conversations: 38, resolved: 35 },
  { month: 'Apr', conversations: 61, resolved: 55 },
  { month: 'May', conversations: 49, resolved: 42 },
  { month: 'Jun', conversations: 33, resolved: 30 },
  { month: 'Jul', conversations: 67, resolved: 60 },
  { month: 'Aug', conversations: 58, resolved: 52 },
  { month: 'Sep', conversations: 71, resolved: 65 },
  { month: 'Oct', conversations: 64, resolved: 58 },
  { month: 'Nov', conversations: 55, resolved: 50 },
  { month: 'Dec', conversations: 42, resolved: 38 }
];

const departmentData: DepartmentData[] = [
  { department: 'Computer Science', professors: 12, students: 180 },
  { department: 'Electrical Engineering', professors: 8, students: 120 },
  { department: 'Mechanical Engineering', professors: 10, students: 150 },
  { department: 'Physics', professors: 6, students: 90 },
  { department: 'Mathematics', professors: 7, students: 105 }
];

const statusData: StatusData[] = [
  { status: 'Active', count: 28, color: '#16A34A' },
  { status: 'On Leave', count: 5, color: '#F59E0B' },
  { status: 'Newly Joined', count: 8, color: '#3B82F6' },
  { status: 'Retired', count: 2, color: '#6B7280' }
];

export function Analytics() {
  const [isLoading, setIsLoading] = useState(false);
  const [timeRange, setTimeRange] = useState('12m');

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'professor':
        return <GraduationCap className="h-4 w-4" />;
      case 'student':
        return <Users className="h-4 w-4" />;
      case 'admin':
        return <Activity className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  const getTypeBadge = (type: string) => {
    const colors = {
      professor: 'bg-primary text-primary-foreground',
      student: 'bg-accent text-accent-foreground',
      admin: 'bg-secondary text-secondary-foreground'
    };

    return (
      <Badge className={colors[type as keyof typeof colors] || colors.admin}>
        {type.charAt(0).toUpperCase() + type.slice(1)}
      </Badge>
    );
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-8 w-16 mb-2" />
                <Skeleton className="h-3 w-20" />
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-64 w-full" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-64 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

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
            <BreadcrumbPage>Analytics</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Analytics Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive insights into university operations</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="3m">Last 3 months</SelectItem>
            <SelectItem value="12m">Last 12 months</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard
          title="Total Professors"
          value="43"
          change={{ value: "+2.3%", type: "increase" }}
          icon={GraduationCap}
        />
        <KpiCard
          title="Total Students"
          value="645"
          change={{ value: "+5.7%", type: "increase" }}
          icon={Users}
        />
        <KpiCard
          title="Active Conversations"
          value="28"
          change={{ value: "-1.2%", type: "decrease" }}
          icon={MessageCircle}
        />
        <KpiCard
          title="Announcements Sent"
          value="156"
          change={{ value: "+12.5%", type: "increase" }}
          icon={Bell}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart - Conversations Over Time */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Conversations Over Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={conversationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="conversations" 
                  stroke="var(--chart-1)" 
                  strokeWidth={2}
                  name="Total Conversations"
                />
                <Line 
                  type="monotone" 
                  dataKey="resolved" 
                  stroke="var(--chart-3)" 
                  strokeWidth={2}
                  name="Resolved"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Bar Chart - Professors by Department */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Faculty by Department
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="department" 
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar 
                  dataKey="professors" 
                  fill="var(--chart-1)" 
                  name="Professors"
                />
                <Bar 
                  dataKey="students" 
                  fill="var(--chart-2)" 
                  name="Students"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart - Professor Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Professor Status Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ status, count }) => `${status}: ${count}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Activity Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockActivityLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={log.avatar} />
                          <AvatarFallback>
                            {getTypeIcon(log.type)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{log.user}</div>
                          <div className="flex items-center gap-1">
                            {getTypeBadge(log.type)}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {log.action}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {formatTime(log.timestamp)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Average Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">2.4 hours</div>
            <p className="text-xs text-muted-foreground">-15% from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Resolution Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">94.2%</div>
            <p className="text-xs text-muted-foreground">+2.1% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Student Satisfaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">4.8/5</div>
            <p className="text-xs text-muted-foreground">Based on 127 feedback responses</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}