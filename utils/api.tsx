import { projectId, publicAnonKey } from './supabase/info';
import { supabase } from './supabase/client';
import { shouldUseDemoAPI, demoAPI } from './demo-api';
import { isDemoModeActive } from './demo-mode';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-00949e1d`;

// Helper function to get auth headers
async function getAuthHeaders() {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  
  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error) {
      console.error("Error getting session:", error);
      headers['Authorization'] = `Bearer ${publicAnonKey}`;
      return headers;
    }
    
    if (session?.access_token) {
      headers['Authorization'] = `Bearer ${session.access_token}`;
    } else {
      // If no session, try to get user token directly
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // For cases where session exists but access_token is not immediately available
        headers['Authorization'] = `Bearer ${publicAnonKey}`;
      } else {
        headers['Authorization'] = `Bearer ${publicAnonKey}`;
      }
    }
  } catch (error) {
    console.error("Auth headers error:", error);
    headers['Authorization'] = `Bearer ${publicAnonKey}`;
  }
  
  return headers;
}

// Generic API call function
async function apiCall(endpoint: string, options: RequestInit = {}, retryCount = 0): Promise<any> {
  const maxRetries = 2;
  
  try {
    const headers = await getAuthHeaders();
    
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        ...headers,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorData;
      
      try {
        errorData = JSON.parse(errorText);
      } catch {
        errorData = { error: errorText || 'Request failed' };
      }

      // If unauthorized and we have retries left, wait a bit and retry
      if (response.status === 401 && retryCount < maxRetries) {
        console.log(`API call unauthorized, retrying... (${retryCount + 1}/${maxRetries})`);
        await new Promise(resolve => setTimeout(resolve, 1000 * (retryCount + 1)));
        return apiCall(endpoint, options, retryCount + 1);
      }
      
      throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    // If it's a network error and we have retries left, retry
    if (retryCount < maxRetries && error instanceof TypeError) {
      console.log(`Network error, retrying... (${retryCount + 1}/${maxRetries})`);
      await new Promise(resolve => setTimeout(resolve, 1000 * (retryCount + 1)));
      return apiCall(endpoint, options, retryCount + 1);
    }
    
    throw error;
  }
}

// Auth API
export const authAPI = {
  signUp: async (userData: { email: string; password: string; name: string; department: string }) => {
    return apiCall('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },
};

// Users API
export const usersAPI = {
  getAll: async () => {
    // Use demo API if in demo mode
    if (shouldUseDemoAPI()) {
      return await demoAPI.getUsers();
    }
    
    // Try authenticated endpoint first, fallback to public if auth fails
    try {
      return await apiCall('/users');
    } catch (error: any) {
      if (error.message.includes('Unauthorized') || error.message.includes('401')) {
        console.log("Auth failed, trying public users endpoint");
        return await apiCall('/users/public');
      }
      throw error;
    }
  },
  
  create: async (userData: any) => {
    if (shouldUseDemoAPI()) {
      return await demoAPI.createUser(userData);
    }
    return apiCall('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },
  
  update: async (id: string, userData: any) => {
    if (shouldUseDemoAPI()) {
      return await demoAPI.updateUser(id, userData);
    }
    return apiCall(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },
  
  delete: async (id: string) => {
    if (shouldUseDemoAPI()) {
      return await demoAPI.deleteUser(id);
    }
    return apiCall(`/users/${id}`, {
      method: 'DELETE',
    });
  },
};

// News API
export const newsAPI = {
  getAll: async () => {
    // Use demo API if in demo mode
    if (shouldUseDemoAPI()) {
      return await demoAPI.getNews();
    }
    
    // Try authenticated endpoint first, fallback to public if auth fails
    try {
      return await apiCall('/news');
    } catch (error: any) {
      if (error.message.includes('Unauthorized') || error.message.includes('401')) {
        console.log("Auth failed, trying public endpoint");
        return await apiCall('/news/public');
      }
      throw error;
    }
  },
  
  create: async (newsData: any) => {
    if (shouldUseDemoAPI()) {
      return await demoAPI.createNews(newsData);
    }
    return apiCall('/news', {
      method: 'POST',
      body: JSON.stringify(newsData),
    });
  },
  
  update: async (id: string, newsData: any) => {
    if (shouldUseDemoAPI()) {
      return await demoAPI.updateNews(id, newsData);
    }
    return apiCall(`/news/${id}`, {
      method: 'PUT',
      body: JSON.stringify(newsData),
    });
  },
  
  delete: async (id: string) => {
    if (shouldUseDemoAPI()) {
      return await demoAPI.deleteNews(id);
    }
    return apiCall(`/news/${id}`, {
      method: 'DELETE',
    });
  },
};

// FAQs API
export const faqsAPI = {
  getAll: async () => {
    // Use demo API if in demo mode
    if (shouldUseDemoAPI()) {
      return await demoAPI.getFAQs();
    }
    
    // Try authenticated endpoint first, fallback to public if auth fails
    try {
      return await apiCall('/faqs');
    } catch (error: any) {
      if (error.message.includes('Unauthorized') || error.message.includes('401')) {
        console.log("Auth failed, trying public FAQ endpoint");
        return await apiCall('/faqs/public');
      }
      throw error;
    }
  },
  
  create: async (faqData: any) => {
    if (shouldUseDemoAPI()) {
      return await demoAPI.createFAQ(faqData);
    }
    return apiCall('/faqs', {
      method: 'POST',
      body: JSON.stringify(faqData),
    });
  },
  
  update: async (id: string, faqData: any) => {
    if (shouldUseDemoAPI()) {
      return await demoAPI.updateFAQ(id, faqData);
    }
    return apiCall(`/faqs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(faqData),
    });
  },
  
  delete: async (id: string) => {
    if (shouldUseDemoAPI()) {
      return await demoAPI.deleteFAQ(id);
    }
    return apiCall(`/faqs/${id}`, {
      method: 'DELETE',
    });
  },
};

// Chatbot API
export const chatAPI = {
  getMessages: async () => {
    return apiCall('/chatbot/messages');
  },
  
  sendMessage: async (messageData: any) => {
    return apiCall('/chatbot/messages', {
      method: 'POST',
      body: JSON.stringify(messageData),
    });
  },
};

// Health check API
export const healthAPI = {
  check: async () => {
    if (shouldUseDemoAPI()) {
      return await demoAPI.getHealth();
    }
    try {
      const response = await fetch(`${API_BASE_URL}/health`, {
        signal: AbortSignal.timeout(5000) // 5 second timeout
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    } catch (error) {
      // If server is not available, return demo mode health
      console.log('Server health check failed, returning demo mode health');
      return await demoAPI.getHealth();
    }
  },
  
  testAuth: async () => {
    if (shouldUseDemoAPI()) {
      return { 
        hasAuthHeader: true, 
        authResult: { user: "demo-user" }, 
        mode: "demo",
        timestamp: new Date().toISOString() 
      };
    }
    try {
      const headers = await getAuthHeaders();
      const response = await fetch(`${API_BASE_URL}/test-auth`, {
        headers,
        signal: AbortSignal.timeout(5000)
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    } catch (error) {
      console.log('Auth test failed, returning demo mode');
      return { 
        hasAuthHeader: true, 
        authResult: { user: "demo-user" }, 
        mode: "demo",
        timestamp: new Date().toISOString() 
      };
    }
  },

  createDemoUsers: async () => {
    if (shouldUseDemoAPI()) {
      return await demoAPI.createDemoUsers();
    }
    try {
      const response = await fetch(`${API_BASE_URL}/create-demo-users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: AbortSignal.timeout(5000)
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    } catch (error) {
      // If server is not available, return demo mode response
      console.log('Create demo users failed, returning demo mode response');
      return await demoAPI.createDemoUsers();
    }
  },

  getStatus: async () => {
    if (shouldUseDemoAPI()) {
      return await demoAPI.getStatus();
    }
    try {
      const response = await fetch(`${API_BASE_URL}/status`, {
        signal: AbortSignal.timeout(5000)
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    } catch (error) {
      console.log('Status check failed, returning demo mode status');
      return await demoAPI.getStatus();
    }
  }
};