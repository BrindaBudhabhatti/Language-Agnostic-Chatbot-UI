import { useState } from "react";
import React from "react";
import { Calendar, Clock, Plus, Edit, Users, FileText, Mail, Video, Search, Filter, Eye, Trash2, Bell, Send, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "./ui/pagination";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { toast } from "sonner@2.0.3";

interface Professor {
  id: string;
  name: string;
  employeeId: string;
  department: string;
  email: string;
  phone: string;
  specialization: string;
  avatar?: string;
  status: 'active' | 'on-leave' | 'inactive' | 'newly-joined' | 'retired';
  joiningDate?: string;
  address?: string;
  qualification?: string;
}

interface ScheduleSlot {
  id: string;
  professorId: string;
  professorName: string;
  day: string;
  time: string;
  subject: string;
  room: string;
  type: 'lecture' | 'lab' | 'office-hours';
}

interface OfficeHours {
  id: string;
  professorId: string;
  professorName: string;
  day: string;
  startTime: string;
  endTime: string;
  location: string;
  isAvailable: boolean;
}

interface Announcement {
  id: string;
  title: string;
  message: string;
  targetAudience: string;
  createdAt: string;
  createdBy: string;
}

const mockProfessors: Professor[] = [
  {
    id: '1',
    name: 'Dr. Rajesh Kumar',
    employeeId: 'EMP001',
    department: 'Computer Science',
    email: 'rajesh.kumar@college.edu',
    phone: '+91 9876543210',
    specialization: 'Machine Learning',
    status: 'active',
    joiningDate: '2018-08-15',
    address: '123 Faculty Colony, Jaipur',
    qualification: 'Ph.D in Computer Science'
  },
  {
    id: '2',
    name: 'Prof. Sunita Sharma',
    employeeId: 'EMP002',
    department: 'Electrical Engineering',
    email: 'sunita.sharma@college.edu',
    phone: '+91 9876543211',
    specialization: 'Power Systems',
    status: 'active',
    joiningDate: '2016-07-20',
    address: '456 University Town, Jaipur',
    qualification: 'M.Tech, Ph.D in Electrical Engineering'
  },
  {
    id: '3',
    name: 'Dr. Amit Patel',
    employeeId: 'EMP003',
    department: 'Mechanical Engineering',
    email: 'amit.patel@college.edu',
    phone: '+91 9876543212',
    specialization: 'Thermodynamics',
    status: 'on-leave',
    joiningDate: '2019-01-10',
    address: '789 Academic Street, Jaipur',
    qualification: 'Ph.D in Mechanical Engineering'
  },
  {
    id: '4',
    name: 'Dr. Priya Agarwal',
    employeeId: 'EMP004',
    department: 'Computer Science',
    email: 'priya.agarwal@college.edu',
    phone: '+91 9876543213',
    specialization: 'Data Science',
    status: 'newly-joined',
    joiningDate: '2024-01-15',
    address: '321 New Campus, Jaipur',
    qualification: 'Ph.D in Data Science'
  },
  {
    id: '5',
    name: 'Prof. Ramesh Gupta',
    employeeId: 'EMP005',
    department: 'Physics',
    email: 'ramesh.gupta@college.edu',
    phone: '+91 9876543214',
    specialization: 'Quantum Physics',
    status: 'retired',
    joiningDate: '1995-06-01',
    address: '567 Senior Faculty Colony, Jaipur',
    qualification: 'Ph.D in Physics'
  },
  {
    id: '6',
    name: 'Dr. Kavita Singh',
    employeeId: 'EMP006',
    department: 'Mathematics',
    email: 'kavita.singh@college.edu',
    phone: '+91 9876543215',
    specialization: 'Applied Mathematics',
    status: 'active',
    joiningDate: '2020-03-12',
    address: '234 Faculty Apartments, Jaipur',
    qualification: 'Ph.D in Mathematics'
  }
];

const mockSchedule: ScheduleSlot[] = [
  {
    id: '1',
    professorId: '1',
    professorName: 'Dr. Rajesh Kumar',
    day: 'Monday',
    time: '09:00-10:00',
    subject: 'Data Structures',
    room: 'CS-101',
    type: 'lecture'
  },
  {
    id: '2',
    professorId: '1',
    professorName: 'Dr. Rajesh Kumar',
    day: 'Monday',
    time: '14:00-15:00',
    subject: 'Office Hours',
    room: 'CS-Faculty-01',
    type: 'office-hours'
  },
  {
    id: '3',
    professorId: '2',
    professorName: 'Prof. Sunita Sharma',
    day: 'Tuesday',
    time: '10:00-11:00',
    subject: 'Circuit Analysis',
    room: 'EE-201',
    type: 'lecture'
  },
  {
    id: '4',
    professorId: '4',
    professorName: 'Dr. Priya Agarwal',
    day: 'Wednesday',
    time: '11:00-12:00',
    subject: 'Machine Learning Lab',
    room: 'CS-Lab-02',
    type: 'lab'
  },
  {
    id: '5',
    professorId: '6',
    professorName: 'Dr. Kavita Singh',
    day: 'Thursday',
    time: '09:00-10:00',
    subject: 'Calculus',
    room: 'MATH-101',
    type: 'lecture'
  }
];

const mockOfficeHours: OfficeHours[] = [
  {
    id: '1',
    professorId: '1',
    professorName: 'Dr. Rajesh Kumar',
    day: 'Monday',
    startTime: '14:00',
    endTime: '16:00',
    location: 'CS-Faculty-01',
    isAvailable: true
  },
  {
    id: '2',
    professorId: '1',
    professorName: 'Dr. Rajesh Kumar',
    day: 'Wednesday',
    startTime: '15:00',
    endTime: '17:00',
    location: 'CS-Faculty-01',
    isAvailable: true
  },
  {
    id: '3',
    professorId: '2',
    professorName: 'Prof. Sunita Sharma',
    day: 'Thursday',
    startTime: '11:00',
    endTime: '13:00',
    location: 'EE-Faculty-02',
    isAvailable: false
  },
  {
    id: '4',
    professorId: '4',
    professorName: 'Dr. Priya Agarwal',
    day: 'Tuesday',
    startTime: '13:00',
    endTime: '15:00',
    location: 'CS-Faculty-03',
    isAvailable: true
  },
  {
    id: '5',
    professorId: '6',
    professorName: 'Dr. Kavita Singh',
    day: 'Friday',
    startTime: '10:00',
    endTime: '12:00',
    location: 'MATH-Faculty-01',
    isAvailable: true
  }
];

const mockAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'Faculty Meeting - March 2024',
    message: 'Monthly faculty meeting scheduled for March 15th at 2:00 PM in Conference Hall.',
    targetAudience: 'All Professors',
    createdAt: '2024-03-10T10:30:00Z',
    createdBy: 'Admin'
  },
  {
    id: '2',
    title: 'Research Grant Applications',
    message: 'Deadline for research grant applications is March 30th. Please submit your proposals.',
    targetAudience: 'Computer Science',
    createdAt: '2024-03-08T14:15:00Z',
    createdBy: 'Dean Research'
  }
];

const departments = ['Computer Science', 'Electrical Engineering', 'Mechanical Engineering', 'Physics', 'Mathematics'];

export function ProfessorAdmin() {
  const [professors, setProfessors] = useState<Professor[]>(mockProfessors);
  const [schedule, setSchedule] = useState<ScheduleSlot[]>(mockSchedule);
  const [officeHours, setOfficeHours] = useState<OfficeHours[]>(mockOfficeHours);
  const [announcements, setAnnouncements] = useState<Announcement[]>(mockAnnouncements);
  
  // Modal states
  const [selectedProfessor, setSelectedProfessor] = useState<Professor | null>(null);
  const [isAddProfessorModalOpen, setIsAddProfessorModalOpen] = useState(false);
  const [isEditProfessorModalOpen, setIsEditProfessorModalOpen] = useState(false);
  const [isViewProfessorModalOpen, setIsViewProfessorModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isAnnouncementModalOpen, setIsAnnouncementModalOpen] = useState(false);
  const [isOfficeHoursModalOpen, setIsOfficeHoursModalOpen] = useState(false);

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [scheduleFilter, setScheduleFilter] = useState('all');

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Form states
  const [newProfessor, setNewProfessor] = useState<Partial<Professor>>({});
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    message: '',
    targetAudience: 'all'
  });

  const getStatusBadge = (status: Professor['status']) => {
    const colors = {
      active: 'bg-success text-success-foreground',
      'on-leave': 'bg-warning text-warning-foreground',
      inactive: 'bg-muted text-muted-foreground',
      'newly-joined': 'bg-blue-500 text-white',
      retired: 'bg-gray-500 text-white'
    };

    const labels = {
      active: 'Active',
      'on-leave': 'On Leave',
      inactive: 'Inactive',
      'newly-joined': 'Newly Joined',
      retired: 'Retired'
    };

    return (
      <Badge className={colors[status]}>
        {labels[status]}
      </Badge>
    );
  };

  const getTypeColor = (type: ScheduleSlot['type']) => {
    switch (type) {
      case 'lecture': return 'bg-primary text-primary-foreground';
      case 'lab': return 'bg-accent text-accent-foreground';
      case 'office-hours': return 'bg-secondary text-secondary-foreground';
    }
  };

  // Filter and search functions
  const filteredProfessors = professors.filter(professor => {
    const matchesSearch = professor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         professor.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         professor.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         professor.employeeId.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDepartment = departmentFilter === 'all' || professor.department === departmentFilter;
    const matchesStatus = statusFilter === 'all' || professor.status === statusFilter;
    
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const filteredSchedule = schedule.filter(slot => {
    return scheduleFilter === 'all' || slot.professorId === scheduleFilter;
  });

  const filteredOfficeHours = officeHours.filter(oh => {
    return scheduleFilter === 'all' || oh.professorId === scheduleFilter;
  });

  // Pagination
  const totalPages = Math.ceil(filteredProfessors.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProfessors = filteredProfessors.slice(startIndex, startIndex + itemsPerPage);

  // Handlers
  const handleAddProfessor = () => {
    if (!newProfessor.name || !newProfessor.email || !newProfessor.employeeId) {
      toast.error('Please fill in all required fields');
      return;
    }

    const professor: Professor = {
      id: Date.now().toString(),
      name: newProfessor.name || '',
      employeeId: newProfessor.employeeId || '',
      department: newProfessor.department || '',
      email: newProfessor.email || '',
      phone: newProfessor.phone || '',
      specialization: newProfessor.specialization || '',
      status: (newProfessor.status as Professor['status']) || 'active',
      joiningDate: newProfessor.joiningDate,
      address: newProfessor.address,
      qualification: newProfessor.qualification
    };

    setProfessors([...professors, professor]);
    setNewProfessor({});
    setIsAddProfessorModalOpen(false);
    toast.success('Professor added successfully');
  };

  const handleEditProfessor = (professor: Professor) => {
    setSelectedProfessor(professor);
    setNewProfessor(professor);
    setIsEditProfessorModalOpen(true);
  };

  const handleUpdateProfessor = () => {
    if (!selectedProfessor) return;

    const updatedProfessors = professors.map(prof => 
      prof.id === selectedProfessor.id ? { ...prof, ...newProfessor } : prof
    );
    
    setProfessors(updatedProfessors);
    setSelectedProfessor(null);
    setNewProfessor({});
    setIsEditProfessorModalOpen(false);
    toast.success('Professor updated successfully');
  };

  const handleDeleteProfessor = (professorId: string) => {
    setProfessors(professors.filter(prof => prof.id !== professorId));
    toast.success('Professor deleted successfully');
  };

  const handleViewProfessor = (professor: Professor) => {
    setSelectedProfessor(professor);
    setIsViewProfessorModalOpen(true);
  };

  const handleSendAnnouncement = () => {
    if (!newAnnouncement.title || !newAnnouncement.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    const announcement: Announcement = {
      id: Date.now().toString(),
      title: newAnnouncement.title,
      message: newAnnouncement.message,
      targetAudience: newAnnouncement.targetAudience === 'all' ? 'All Professors' : newAnnouncement.targetAudience,
      createdAt: new Date().toISOString(),
      createdBy: 'Admin User'
    };

    setAnnouncements([announcement, ...announcements]);
    setNewAnnouncement({ title: '', message: '', targetAudience: 'all' });
    setIsAnnouncementModalOpen(false);
    toast.success('Announcement sent successfully');
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const timeSlots = [
    '09:00-10:00', '10:00-11:00', '11:00-12:00', '12:00-13:00',
    '14:00-15:00', '15:00-16:00', '16:00-17:00', '17:00-18:00'
  ];

  const ProfessorFormModal = ({ isOpen, onClose, onSave, professor, title }: {
    isOpen: boolean;
    onClose: () => void;
    onSave: () => void;
    professor: Partial<Professor>;
    title: string;
  }) => (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input 
              id="name"
              value={newProfessor.name || ''} 
              onChange={(e) => setNewProfessor({...newProfessor, name: e.target.value})}
              placeholder="Enter full name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input 
              id="email"
              type="email"
              value={newProfessor.email || ''} 
              onChange={(e) => setNewProfessor({...newProfessor, email: e.target.value})}
              placeholder="Enter email address"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="employeeId">Employee ID *</Label>
            <Input 
              id="employeeId"
              value={newProfessor.employeeId || ''} 
              onChange={(e) => setNewProfessor({...newProfessor, employeeId: e.target.value})}
              placeholder="Enter employee ID"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input 
              id="phone"
              value={newProfessor.phone || ''} 
              onChange={(e) => setNewProfessor({...newProfessor, phone: e.target.value})}
              placeholder="Enter phone number"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="department">Department</Label>
            <Select value={newProfessor.department || ''} onValueChange={(value) => setNewProfessor({...newProfessor, department: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Select department" />
              </SelectTrigger>
              <SelectContent>
                {departments.map(dept => (
                  <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="specialization">Specialization</Label>
            <Input 
              id="specialization"
              value={newProfessor.specialization || ''} 
              onChange={(e) => setNewProfessor({...newProfessor, specialization: e.target.value})}
              placeholder="Enter specialization"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={newProfessor.status || 'active'} onValueChange={(value) => setNewProfessor({...newProfessor, status: value as Professor['status']})}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="on-leave">On Leave</SelectItem>
                <SelectItem value="newly-joined">Newly Joined</SelectItem>
                <SelectItem value="retired">Retired</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="joiningDate">Joining Date</Label>
            <Input 
              id="joiningDate"
              type="date"
              value={newProfessor.joiningDate || ''} 
              onChange={(e) => setNewProfessor({...newProfessor, joiningDate: e.target.value})}
            />
          </div>
          <div className="col-span-2 space-y-2">
            <Label htmlFor="qualification">Qualification</Label>
            <Input 
              id="qualification"
              value={newProfessor.qualification || ''} 
              onChange={(e) => setNewProfessor({...newProfessor, qualification: e.target.value})}
              placeholder="Enter qualification"
            />
          </div>
          <div className="col-span-2 space-y-2">
            <Label htmlFor="address">Address</Label>
            <Textarea 
              id="address"
              value={newProfessor.address || ''} 
              onChange={(e) => setNewProfessor({...newProfessor, address: e.target.value})}
              placeholder="Enter address"
              rows={3}
            />
          </div>
        </div>
        <div className="flex justify-end space-x-2 pt-4">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={onSave}>Save Professor</Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Professor Administration</h1>
          <p className="text-muted-foreground">Manage faculty schedules and office hours</p>
        </div>
        <div className="flex items-center space-x-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
                {announcements.length > 0 && (
                  <Badge className="ml-2 bg-red-500 text-white">{announcements.length}</Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="p-2">
                <h4 className="font-semibold mb-2">Recent Announcements</h4>
                {announcements.slice(0, 5).map(announcement => (
                  <div key={announcement.id} className="p-2 border-b last:border-b-0">
                    <div className="font-medium text-sm">{announcement.title}</div>
                    <div className="text-xs text-muted-foreground truncate">{announcement.message}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {new Date(announcement.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Dialog open={isAnnouncementModalOpen} onOpenChange={setIsAnnouncementModalOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Send className="h-4 w-4 mr-2" />
                Send Announcement
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Send Announcement</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input 
                    id="title"
                    value={newAnnouncement.title} 
                    onChange={(e) => setNewAnnouncement({...newAnnouncement, title: e.target.value})}
                    placeholder="Announcement title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea 
                    id="message"
                    value={newAnnouncement.message} 
                    onChange={(e) => setNewAnnouncement({...newAnnouncement, message: e.target.value})}
                    placeholder="Type your announcement message here..."
                    rows={4}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="audience">Target Audience</Label>
                  <Select value={newAnnouncement.targetAudience} onValueChange={(value) => setNewAnnouncement({...newAnnouncement, targetAudience: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select audience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Professors</SelectItem>
                      {departments.map(dept => (
                        <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsAnnouncementModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSendAnnouncement}>
                    <Send className="h-4 w-4 mr-2" />
                    Send Announcement
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isAddProfessorModalOpen} onOpenChange={setIsAddProfessorModalOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Professor
              </Button>
            </DialogTrigger>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="professors" className="space-y-6">
        <TabsList>
          <TabsTrigger value="professors">Professors</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="office-hours">Office Hours</TabsTrigger>
        </TabsList>

        {/* Professors Tab */}
        <TabsContent value="professors" className="space-y-6">
          {/* Search and Filters */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center space-x-2 flex-1">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search professors..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Departments" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="on-leave">On Leave</SelectItem>
                  <SelectItem value="newly-joined">Newly Joined</SelectItem>
                  <SelectItem value="retired">Retired</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Professor</TableHead>
                    <TableHead>Employee ID</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Specialization</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedProfessors.map((professor) => (
                    <TableRow key={professor.id} className="hover:bg-muted/50 transition-colors">
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={professor.avatar} />
                            <AvatarFallback>
                              {professor.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{professor.name}</div>
                            <div className="text-sm text-muted-foreground">{professor.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono">{professor.employeeId}</TableCell>
                      <TableCell>{professor.department}</TableCell>
                      <TableCell className="text-muted-foreground">{professor.specialization}</TableCell>
                      <TableCell>{getStatusBadge(professor.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleViewProfessor(professor)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleEditProfessor(professor)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Calendar className="h-4 w-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Professor</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete {professor.name}? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeleteProfessor(professor.id)}>
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious 
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                  />
                </PaginationItem>
                {[...Array(totalPages)].map((_, i) => (
                  <PaginationItem key={i}>
                    <PaginationLink 
                      onClick={() => setCurrentPage(i + 1)}
                      isActive={currentPage === i + 1}
                      className="cursor-pointer"
                    >
                      {i + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext 
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </TabsContent>

        {/* Schedule Tab */}
        <TabsContent value="schedule" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h3>Class Timetable</h3>
              <Select value={scheduleFilter} onValueChange={setScheduleFilter}>
                <SelectTrigger className="w-60">
                  <SelectValue placeholder="Filter by Professor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Professors</SelectItem>
                  {professors.map(prof => (
                    <SelectItem key={prof.id} value={prof.id}>{prof.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Dialog open={isScheduleModalOpen} onOpenChange={setIsScheduleModalOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Schedule
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Schedule Slot</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="professor">Professor</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select professor" />
                      </SelectTrigger>
                      <SelectContent>
                        {professors.map(prof => (
                          <SelectItem key={prof.id} value={prof.id}>{prof.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="day">Day</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select day" />
                        </SelectTrigger>
                        <SelectContent>
                          {days.map(day => (
                            <SelectItem key={day} value={day}>{day}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time">Time</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map(slot => (
                            <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input placeholder="Subject name" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="room">Room</Label>
                      <Input placeholder="Room number" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="type">Type</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="lecture">Lecture</SelectItem>
                          <SelectItem value="lab">Lab</SelectItem>
                          <SelectItem value="office-hours">Office Hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsScheduleModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button>Add Schedule</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Schedule Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Professor</TableHead>
                    <TableHead>Day</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSchedule.map((slot) => (
                    <TableRow key={slot.id} className="hover:bg-muted/50 transition-colors">
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {slot.professorName.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span>{slot.professorName}</span>
                        </div>
                      </TableCell>
                      <TableCell>{slot.day}</TableCell>
                      <TableCell className="font-mono">{slot.time}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Badge className={getTypeColor(slot.type)}>
                            {slot.type}
                          </Badge>
                          <span>{slot.subject}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{slot.room}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          <Calendar className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Office Hours Tab */}
        <TabsContent value="office-hours" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h3>Office Hours Management</h3>
              <Select value={scheduleFilter} onValueChange={setScheduleFilter}>
                <SelectTrigger className="w-60">
                  <SelectValue placeholder="Filter by Professor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Professors</SelectItem>
                  {professors.map(prof => (
                    <SelectItem key={prof.id} value={prof.id}>{prof.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Office Hours
            </Button>
          </div>

          {/* Office Hours Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Professor</TableHead>
                    <TableHead>Day</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOfficeHours.map((oh) => (
                    <TableRow key={oh.id} className="hover:bg-muted/50 transition-colors">
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {oh.professorName.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span>{oh.professorName}</span>
                        </div>
                      </TableCell>
                      <TableCell>{oh.day}</TableCell>
                      <TableCell className="font-mono">{oh.startTime} - {oh.endTime}</TableCell>
                      <TableCell className="text-muted-foreground">{oh.location}</TableCell>
                      <TableCell>
                        <Badge className={oh.isAvailable ? 'bg-success text-success-foreground' : 'bg-warning text-warning-foreground'}>
                          {oh.isAvailable ? 'Available' : 'Not Available'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <ProfessorFormModal
        isOpen={isAddProfessorModalOpen}
        onClose={() => {
          setIsAddProfessorModalOpen(false);
          setNewProfessor({});
        }}
        onSave={handleAddProfessor}
        professor={newProfessor}
        title="Add New Professor"
      />

      <ProfessorFormModal
        isOpen={isEditProfessorModalOpen}
        onClose={() => {
          setIsEditProfessorModalOpen(false);
          setNewProfessor({});
          setSelectedProfessor(null);
        }}
        onSave={handleUpdateProfessor}
        professor={newProfessor}
        title="Edit Professor"
      />

      {/* View Professor Modal */}
      <Dialog open={isViewProfessorModalOpen} onOpenChange={setIsViewProfessorModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Professor Profile</DialogTitle>
          </DialogHeader>
          {selectedProfessor && (
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={selectedProfessor.avatar} />
                  <AvatarFallback className="text-lg">
                    {selectedProfessor.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-semibold">{selectedProfessor.name}</h3>
                  <p className="text-muted-foreground">{selectedProfessor.department}</p>
                  {getStatusBadge(selectedProfessor.status)}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Employee ID</Label>
                  <p className="font-mono">{selectedProfessor.employeeId}</p>
                </div>
                <div>
                  <Label>Email</Label>
                  <p>{selectedProfessor.email}</p>
                </div>
                <div>
                  <Label>Phone</Label>
                  <p>{selectedProfessor.phone}</p>
                </div>
                <div>
                  <Label>Specialization</Label>
                  <p>{selectedProfessor.specialization}</p>
                </div>
                <div>
                  <Label>Joining Date</Label>
                  <p>{selectedProfessor.joiningDate ? new Date(selectedProfessor.joiningDate).toLocaleDateString() : 'N/A'}</p>
                </div>
                <div>
                  <Label>Qualification</Label>
                  <p>{selectedProfessor.qualification || 'N/A'}</p>
                </div>
                <div className="col-span-2">
                  <Label>Address</Label>
                  <p>{selectedProfessor.address || 'N/A'}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}