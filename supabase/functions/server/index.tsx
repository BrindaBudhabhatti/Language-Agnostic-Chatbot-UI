import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "jsr:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Create Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// Initialize sample data and default users on server startup
async function initializeSampleData() {
  try {
    // Check if sample data already exists
    const existingNews = await kv.getByPrefix("news:");
    const existingFAQs = await kv.getByPrefix("faq:");
    
    // Create default admin users if they don't exist
    await createDefaultAdminUsers();

    // Add sample news if none exist
    if (existingNews.length === 0) {
      const sampleNews = [
        {
          id: "news-1",
          title: "Smart India Hackathon 2024 Registration Open",
          content: "Registration for Smart India Hackathon 2024 is now open for all eligible students. Join us for an exciting journey of innovation!",
          category: "announcement",
          status: "published",
          publishedDate: new Date().toISOString(),
          views: 1247
        },
        {
          id: "news-2",
          title: "New AI Platform Launched",
          content: "Our new AI-powered learning platform is now available for all participants. Explore advanced features and tools.",
          category: "update",
          status: "published",
          publishedDate: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
          views: 892
        },
        {
          id: "news-3",
          title: "Upcoming Technical Workshop",
          content: "Join us for an advanced technical workshop on AI and Machine Learning. Limited seats available.",
          category: "event",
          status: "draft",
          publishedDate: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
          views: 0
        }
      ];

      for (const news of sampleNews) {
        await kv.set(`news:${news.id}`, news);
      }
      console.log("Sample news data initialized");
    }

    // Add sample FAQs if none exist
    if (existingFAQs.length === 0) {
      const sampleFAQs = [
        {
          id: "faq-1",
          question: "How do I register for Smart India Hackathon 2024?",
          answer: "To register, visit our official website and click on the 'Register Now' button. You'll need to provide your details and team information.",
          category: "registration",
          status: "published",
          views: 2847
        },
        {
          id: "faq-2",
          question: "What are the eligibility criteria?",
          answer: "Students currently enrolled in any recognized educational institution in India are eligible to participate.",
          category: "general",
          status: "published",
          views: 1923
        },
        {
          id: "faq-3",
          question: "What technologies can we use?",
          answer: "You can use any programming language, framework, or technology stack of your choice for the hackathon.",
          category: "technical",
          status: "published",
          views: 1654
        },
        {
          id: "faq-4",
          question: "How to reset my password?",
          answer: "Use the 'Forgot Password' option on the login page to reset your password via email.",
          category: "technical",
          status: "draft",
          views: 0
        }
      ];

      for (const faq of sampleFAQs) {
        await kv.set(`faq:${faq.id}`, faq);
      }
      console.log("Sample FAQ data initialized");
    }
  } catch (error) {
    console.error("Error initializing sample data:", error);
  }
}

// Function to create default admin users
async function createDefaultAdminUsers() {
  const defaultUsers = [
    {
      email: "admin@rajasthan.gov.in",
      password: "admin123",
      name: "Dr. Rajesh Kumar",
      department: "Administration"
    },
    {
      email: "director@university.edu", 
      password: "admin123",
      name: "Prof. Sunita Sharma",
      department: "Academic Affairs"
    }
  ];

  console.log("Initializing default admin users...");

  for (const userData of defaultUsers) {
    try {
      console.log(`Processing user: ${userData.email}`);
      
      // Check if user already exists
      const { data: existingUser, error: checkError } = await supabase.auth.admin.getUserByEmail(userData.email);
      
      console.log(`Check result for ${userData.email}:`, { 
        exists: !!existingUser.user, 
        error: checkError?.message 
      });
      
      if (checkError && !checkError.message.includes("User not found")) {
        console.log(`Error checking user ${userData.email}:`, checkError.message);
        continue;
      }
      
      if (!existingUser.user) {
        console.log(`Creating user: ${userData.email}`);
        
        // Create the user
        const { data, error } = await supabase.auth.admin.createUser({
          email: userData.email,
          password: userData.password,
          user_metadata: {
            name: userData.name,
            department: userData.department,
            role: 'admin'
          },
          email_confirm: true
        });

        if (error) {
          console.log(`❌ Error creating user ${userData.email}:`, error.message);
          console.log(`Full error:`, error);
        } else if (data.user) {
          // Store user data in KV store
          const kvData = {
            id: data.user.id,
            email: userData.email,
            name: userData.name,
            department: userData.department,
            role: 'admin',
            status: 'active',
            joinedDate: new Date().toISOString()
          };
          
          await kv.set(`user:${data.user.id}`, kvData);
          console.log(`✓ Created default admin user: ${userData.email} (ID: ${data.user.id})`);
        } else {
          console.log(`❌ No user data returned for ${userData.email}`);
        }
      } else {
        console.log(`✓ Admin user already exists: ${userData.email} (ID: ${existingUser.user.id})`);
        
        // Ensure user data exists in KV store
        const existingKvData = await kv.get(`user:${existingUser.user.id}`);
        if (!existingKvData) {
          const kvData = {
            id: existingUser.user.id,
            email: userData.email,
            name: userData.name,
            department: userData.department,
            role: 'admin',
            status: 'active',
            joinedDate: existingUser.user.created_at || new Date().toISOString()
          };
          
          await kv.set(`user:${existingUser.user.id}`, kvData);
          console.log(`✓ Added KV data for existing user: ${userData.email}`);
        }
      }
    } catch (error) {
      console.log(`❌ Exception with user ${userData.email}:`, error);
    }
  }
  
  console.log("Default admin users initialization completed");
}

// Initialize sample data
initializeSampleData();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Helper function to authenticate user
async function authenticateUser(request: Request) {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader) {
    return { error: 'No authorization header provided', user: null };
  }
  
  const accessToken = authHeader.split(' ')[1];
  if (!accessToken) {
    return { error: 'No access token provided', user: null };
  }
  
  try {
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    if (error) {
      console.log("Auth error:", error.message);
      return { error: error.message, user: null };
    }
    
    if (!user) {
      return { error: 'No user found', user: null };
    }
    
    return { error: null, user };
  } catch (error) {
    console.log("Auth exception:", error);
    return { error: 'Authentication failed', user: null };
  }
}

// Health check endpoint
app.get("/make-server-00949e1d/health", (c) => {
  return c.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Endpoint to manually create demo users
app.post("/make-server-00949e1d/create-demo-users", async (c) => {
  try {
    console.log("Manual demo user creation requested");
    await createDefaultAdminUsers();
    return c.json({ 
      success: true, 
      message: "Demo users created successfully",
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("Error creating demo users:", error);
    return c.json({ 
      success: false, 
      error: "Failed to create demo users",
      details: error.message
    }, 500);
  }
});

// Test endpoint to debug authentication
app.get("/make-server-00949e1d/test-auth", async (c) => {
  const authHeader = c.req.header('Authorization');
  console.log("Auth header received:", authHeader);
  
  const auth = await authenticateUser(c.req.raw);
  return c.json({ 
    hasAuthHeader: !!authHeader,
    authResult: auth.error ? { error: auth.error } : { user: auth.user?.id },
    timestamp: new Date().toISOString()
  });
});

// Status endpoint to check system state
app.get("/make-server-00949e1d/status", async (c) => {
  try {
    const users = await kv.getByPrefix("user:");
    const news = await kv.getByPrefix("news:");
    const faqs = await kv.getByPrefix("faq:");
    
    // Try to get admin users from auth
    let authUsers = [];
    let authCheckErrors = [];
    
    const testEmails = ["admin@rajasthan.gov.in", "director@university.edu"];
    
    for (const email of testEmails) {
      try {
        const { data, error } = await supabase.auth.admin.getUserByEmail(email);
        if (error) {
          authCheckErrors.push(`${email}: ${error.message}`);
        } else if (data.user) {
          authUsers.push({
            email: email,
            id: data.user.id,
            created: data.user.created_at
          });
        }
      } catch (error) {
        authCheckErrors.push(`${email}: ${error.message}`);
      }
    }
    
    return c.json({
      status: "ok",
      data: {
        users: users.length,
        news: news.length,
        faqs: faqs.length,
        authUsers: authUsers.length,
        authUserDetails: authUsers,
        authErrors: authCheckErrors,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.log("Status check error:", error);
    return c.json({ error: "Status check failed", details: error.message }, 500);
  }
});

// Auth endpoints
app.post("/make-server-00949e1d/auth/signup", async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, name, department } = body;

    // Create user with auto-confirm
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { 
        name, 
        department,
        role: 'admin' // Only allow admin users
      },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log("Sign up error:", error);
      return c.json({ error: error.message }, 400);
    }

    // Store user data in KV store
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      email,
      name,
      department,
      role: 'admin',
      status: 'active',
      joinedDate: new Date().toISOString()
    });

    return c.json({ user: data.user });
  } catch (error) {
    console.log("Sign up error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Public users endpoint (no auth required for testing)
app.get("/make-server-00949e1d/users/public", async (c) => {
  try {
    let users = await kv.getByPrefix("user:");
    
    // If no users exist, create sample data
    if (users.length === 0) {
      const sampleUsers = [
        {
          id: "user-1",
          name: "Dr. Rajesh Kumar",
          email: "rajesh.kumar@sih.gov.in",
          role: "admin",
          status: "active",
          joinedDate: "2023-01-15"
        },
        {
          id: "user-2",
          name: "Priya Sharma",
          email: "priya.sharma@sih.gov.in",
          role: "admin",
          status: "active",
          joinedDate: "2023-03-20"
        }
      ];

      for (const user of sampleUsers) {
        await kv.set(`user:${user.id}`, user);
      }
      users = sampleUsers;
    }
    
    return c.json({ users });
  } catch (error) {
    console.log("Get public users error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Users endpoints
app.get("/make-server-00949e1d/users", async (c) => {
  try {
    const auth = await authenticateUser(c.req.raw);
    if (auth.error) {
      console.log("Users auth failed:", auth.error);
      return c.json({ error: auth.error }, 401);
    }

    const users = await kv.getByPrefix("user:");
    return c.json({ users });
  } catch (error) {
    console.log("Get users error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

app.post("/make-server-00949e1d/users", async (c) => {
  try {
    const auth = await authenticateUser(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, 401);
    }

    const body = await c.req.json();
    const userId = crypto.randomUUID();
    const user = {
      id: userId,
      ...body,
      joinedDate: new Date().toISOString()
    };

    await kv.set(`user:${userId}`, user);
    return c.json({ user });
  } catch (error) {
    console.log("Create user error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

app.put("/make-server-00949e1d/users/:id", async (c) => {
  try {
    const auth = await authenticateUser(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, 401);
    }

    const userId = c.req.param("id");
    const body = await c.req.json();
    
    const existingUser = await kv.get(`user:${userId}`);
    if (!existingUser) {
      return c.json({ error: "User not found" }, 404);
    }

    const updatedUser = { ...existingUser, ...body };
    await kv.set(`user:${userId}`, updatedUser);
    return c.json({ user: updatedUser });
  } catch (error) {
    console.log("Update user error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

app.delete("/make-server-00949e1d/users/:id", async (c) => {
  try {
    const auth = await authenticateUser(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, 401);
    }

    const userId = c.req.param("id");
    await kv.del(`user:${userId}`);
    return c.json({ success: true });
  } catch (error) {
    console.log("Delete user error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Public news endpoint (no auth required for testing)
app.get("/make-server-00949e1d/news/public", async (c) => {
  try {
    const news = await kv.getByPrefix("news:");
    return c.json({ news });
  } catch (error) {
    console.log("Get public news error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// News endpoints
app.get("/make-server-00949e1d/news", async (c) => {
  try {
    const auth = await authenticateUser(c.req.raw);
    if (auth.error) {
      console.log("News auth failed:", auth.error);
      return c.json({ error: auth.error }, 401);
    }

    const news = await kv.getByPrefix("news:");
    return c.json({ news });
  } catch (error) {
    console.log("Get news error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

app.post("/make-server-00949e1d/news", async (c) => {
  try {
    const auth = await authenticateUser(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, 401);
    }

    const body = await c.req.json();
    const newsId = crypto.randomUUID();
    const newsItem = {
      id: newsId,
      ...body,
      publishedDate: new Date().toISOString(),
      views: 0
    };

    await kv.set(`news:${newsId}`, newsItem);
    return c.json({ news: newsItem });
  } catch (error) {
    console.log("Create news error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

app.put("/make-server-00949e1d/news/:id", async (c) => {
  try {
    const auth = await authenticateUser(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, 401);
    }

    const newsId = c.req.param("id");
    const body = await c.req.json();
    
    const existingNews = await kv.get(`news:${newsId}`);
    if (!existingNews) {
      return c.json({ error: "News not found" }, 404);
    }

    const updatedNews = { ...existingNews, ...body };
    await kv.set(`news:${newsId}`, updatedNews);
    return c.json({ news: updatedNews });
  } catch (error) {
    console.log("Update news error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

app.delete("/make-server-00949e1d/news/:id", async (c) => {
  try {
    const auth = await authenticateUser(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, 401);
    }

    const newsId = c.req.param("id");
    await kv.del(`news:${newsId}`);
    return c.json({ success: true });
  } catch (error) {
    console.log("Delete news error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Public FAQs endpoint (no auth required for testing)
app.get("/make-server-00949e1d/faqs/public", async (c) => {
  try {
    const faqs = await kv.getByPrefix("faq:");
    return c.json({ faqs });
  } catch (error) {
    console.log("Get public FAQs error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// FAQ endpoints
app.get("/make-server-00949e1d/faqs", async (c) => {
  try {
    const auth = await authenticateUser(c.req.raw);
    if (auth.error) {
      console.log("FAQs auth failed:", auth.error);
      return c.json({ error: auth.error }, 401);
    }

    const faqs = await kv.getByPrefix("faq:");
    return c.json({ faqs });
  } catch (error) {
    console.log("Get FAQs error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

app.post("/make-server-00949e1d/faqs", async (c) => {
  try {
    const auth = await authenticateUser(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, 401);
    }

    const body = await c.req.json();
    const faqId = crypto.randomUUID();
    const faq = {
      id: faqId,
      ...body,
      views: 0
    };

    await kv.set(`faq:${faqId}`, faq);
    return c.json({ faq });
  } catch (error) {
    console.log("Create FAQ error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

app.put("/make-server-00949e1d/faqs/:id", async (c) => {
  try {
    const auth = await authenticateUser(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, 401);
    }

    const faqId = c.req.param("id");
    const body = await c.req.json();
    
    const existingFaq = await kv.get(`faq:${faqId}`);
    if (!existingFaq) {
      return c.json({ error: "FAQ not found" }, 404);
    }

    const updatedFaq = { ...existingFaq, ...body };
    await kv.set(`faq:${faqId}`, updatedFaq);
    return c.json({ faq: updatedFaq });
  } catch (error) {
    console.log("Update FAQ error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

app.delete("/make-server-00949e1d/faqs/:id", async (c) => {
  try {
    const auth = await authenticateUser(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, 401);
    }

    const faqId = c.req.param("id");
    await kv.del(`faq:${faqId}`);
    return c.json({ success: true });
  } catch (error) {
    console.log("Delete FAQ error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Chatbot message endpoints
app.get("/make-server-00949e1d/chatbot/messages", async (c) => {
  try {
    const auth = await authenticateUser(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, 401);
    }

    const messages = await kv.getByPrefix("chatbot:");
    return c.json({ messages });
  } catch (error) {
    console.log("Get chatbot messages error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

app.post("/make-server-00949e1d/chatbot/messages", async (c) => {
  try {
    const auth = await authenticateUser(c.req.raw);
    if (auth.error) {
      return c.json({ error: auth.error }, 401);
    }

    const body = await c.req.json();
    const messageId = crypto.randomUUID();
    const message = {
      id: messageId,
      ...body,
      timestamp: new Date().toISOString(),
      userId: auth.user.id
    };

    await kv.set(`chatbot:${messageId}`, message);
    return c.json({ message });
  } catch (error) {
    console.log("Create chatbot message error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

Deno.serve(app.fetch);