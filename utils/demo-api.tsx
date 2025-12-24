// Demo API that returns mock data when in demo mode
import { isDemoModeActive, getDemoUser } from './demo-mode';

// Mock data for demo mode
const mockUsers = [
  {
    id: "demo-user-1",
    name: "Dr. Rajesh Kumar",
    email: "admin@rajasthan.gov.in",
    role: "admin",
    status: "active",
    joinedDate: "2023-01-15"
  },
  {
    id: "demo-user-2",
    name: "Prof. Sunita Sharma",
    email: "director@university.edu",
    role: "admin",
    status: "active",
    joinedDate: "2023-03-20"
  },
  {
    id: "demo-user-3",
    name: "Priya Sharma",
    email: "priya.sharma@sih.gov.in",
    role: "admin",
    status: "active",
    joinedDate: "2024-01-10"
  }
];

const mockNews = [
  {
    id: "demo-news-1",
    title: "Smart India Hackathon 2024 Registration Open",
    content: "Registration for Smart India Hackathon 2024 is now open for all eligible students. Join us for an exciting journey of innovation and discovery.",
    category: "announcement",
    status: "published",
    publishedDate: new Date().toISOString(),
    views: 1247
  },
  {
    id: "demo-news-2",
    title: "New AI Platform Launched",
    content: "Our new AI-powered learning platform is now available for all participants. Explore advanced features and cutting-edge tools.",
    category: "update",
    status: "published",
    publishedDate: new Date(Date.now() - 86400000).toISOString(),
    views: 892
  },
  {
    id: "demo-news-3",
    title: "Upcoming Technical Workshop",
    content: "Join us for an advanced technical workshop on AI and Machine Learning. Limited seats available - register now!",
    category: "event",
    status: "draft",
    publishedDate: new Date(Date.now() + 86400000).toISOString(),
    views: 0
  }
];

const mockFAQs = [
  {
    id: "demo-faq-1",
    question: "How do I register for Smart India Hackathon 2024?",
    answer: "To register, visit our official website and click on the 'Register Now' button. You'll need to provide your details and team information.",
    category: "registration",
    status: "published",
    views: 2847
  },
  {
    id: "demo-faq-2",
    question: "What are the eligibility criteria?",
    answer: "Students currently enrolled in any recognized educational institution in India are eligible to participate.",
    category: "general",
    status: "published",
    views: 1923
  },
  {
    id: "demo-faq-3",
    question: "What technologies can we use?",
    answer: "You can use any programming language, framework, or technology stack of your choice for the hackathon.",
    category: "technical",
    status: "published",
    views: 1654
  },
  {
    id: "demo-faq-4",
    question: "How to reset my password?",
    answer: "Use the 'Forgot Password' option on the login page to reset your password via email.",
    category: "technical",
    status: "draft",
    views: 0
  }
];

// Demo API functions
export const demoAPI = {
  // Users
  getUsers: async () => {
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
    return { users: mockUsers };
  },

  createUser: async (userData: any) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newUser = {
      id: `demo-user-${Date.now()}`,
      ...userData,
      status: 'active',
      joinedDate: new Date().toISOString()
    };
    mockUsers.push(newUser);
    return { user: newUser };
  },

  updateUser: async (id: string, userData: any) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const index = mockUsers.findIndex(u => u.id === id);
    if (index !== -1) {
      mockUsers[index] = { ...mockUsers[index], ...userData };
      return { user: mockUsers[index] };
    }
    throw new Error('User not found');
  },

  deleteUser: async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const index = mockUsers.findIndex(u => u.id === id);
    if (index !== -1) {
      mockUsers.splice(index, 1);
      return { success: true };
    }
    throw new Error('User not found');
  },

  // News
  getNews: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { news: mockNews };
  },

  createNews: async (newsData: any) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newNews = {
      id: `demo-news-${Date.now()}`,
      ...newsData,
      publishedDate: new Date().toISOString(),
      views: 0
    };
    mockNews.push(newNews);
    return { news: newNews };
  },

  updateNews: async (id: string, newsData: any) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const index = mockNews.findIndex(n => n.id === id);
    if (index !== -1) {
      mockNews[index] = { ...mockNews[index], ...newsData };
      return { news: mockNews[index] };
    }
    throw new Error('News not found');
  },

  deleteNews: async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const index = mockNews.findIndex(n => n.id === id);
    if (index !== -1) {
      mockNews.splice(index, 1);
      return { success: true };
    }
    throw new Error('News not found');
  },

  // FAQs
  getFAQs: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { faqs: mockFAQs };
  },

  createFAQ: async (faqData: any) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newFAQ = {
      id: `demo-faq-${Date.now()}`,
      ...faqData,
      views: 0
    };
    mockFAQs.push(newFAQ);
    return { faq: newFAQ };
  },

  updateFAQ: async (id: string, faqData: any) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const index = mockFAQs.findIndex(f => f.id === id);
    if (index !== -1) {
      mockFAQs[index] = { ...mockFAQs[index], ...faqData };
      return { faq: mockFAQs[index] };
    }
    throw new Error('FAQ not found');
  },

  deleteFAQ: async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const index = mockFAQs.findIndex(f => f.id === id);
    if (index !== -1) {
      mockFAQs.splice(index, 1);
      return { success: true };
    }
    throw new Error('FAQ not found');
  },

  // Health/Status
  getHealth: async () => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return { 
      status: "ok", 
      mode: "demo",
      timestamp: new Date().toISOString() 
    };
  },

  createDemoUsers: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { 
      success: true, 
      message: "Demo users already available",
      timestamp: new Date().toISOString()
    };
  },

  getStatus: async () => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return {
      status: "ok",
      data: {
        users: mockUsers.length,
        news: mockNews.length,
        faqs: mockFAQs.length,
        authUsers: 2,
        mode: "demo",
        timestamp: new Date().toISOString()
      }
    };
  }
};

// Check if we should use demo API
export function shouldUseDemoAPI(): boolean {
  return isDemoModeActive();
}