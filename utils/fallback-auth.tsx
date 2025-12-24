// Fallback authentication for development when Supabase auth is not working
interface FallbackUser {
  email: string;
  password: string;
  name: string;
  department: string;
  role: "admin" | "student";
  studentId?: string;
  year?: number;
  course?: string;
}

const fallbackUsers: FallbackUser[] = [
  // Admin accounts
  {
    email: "admin@rajasthan.gov.in",
    password: "admin123",
    name: "Dr. Rajesh Kumar",
    department: "Administration",
    role: "admin"
  },
  {
    email: "director@university.edu",
    password: "admin123", 
    name: "Prof. Sunita Sharma",
    department: "Academic Affairs",
    role: "admin"
  },
  // Student demo accounts
  {
    email: "aarav.sharma@student.edu",
    password: "student123",
    name: "Aarav Sharma",
    department: "Computer Science Engineering",
    role: "student",
    studentId: "CSE2021001",
    year: 3,
    course: "B.Tech Computer Science"
  },
  {
    email: "priya.gupta@student.edu",
    password: "student123",
    name: "Priya Gupta",
    department: "Information Technology",
    role: "student",
    studentId: "IT2022045",
    year: 2,
    course: "B.Tech Information Technology"
  },
  {
    email: "rohit.verma@student.edu",
    password: "student123",
    name: "Rohit Verma",
    department: "Mechanical Engineering",
    role: "student",
    studentId: "ME2020123",
    year: 4,
    course: "B.Tech Mechanical Engineering"
  },
  {
    email: "kavya.singh@student.edu",
    password: "student123",
    name: "Kavya Singh",
    department: "Electronics & Communication",
    role: "student",
    studentId: "ECE2021078",
    year: 3,
    course: "B.Tech Electronics & Communication"
  },
  {
    email: "arjun.patel@student.edu",
    password: "student123",
    name: "Arjun Patel",
    department: "Computer Science Engineering",
    role: "student",
    studentId: "CSE2023012",
    year: 1,
    course: "B.Tech Computer Science"
  }
];

export function checkFallbackAuth(email: string, password: string): FallbackUser | null {
  const user = fallbackUsers.find(u => 
    u.email.toLowerCase() === email.toLowerCase() && 
    u.password === password
  );
  
  return user || null;
}

export function getFallbackUsers(): FallbackUser[] {
  return fallbackUsers;
}