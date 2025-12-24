import { Users, Brain, TrendingUp, Activity, BookOpen, Settings, Sparkles, Bot, Edit, Trash2, Calendar, ExternalLink } from "lucide-react";
import { KpiCard } from "./KpiCard";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const platformStats = [
  {
    title: "Total Participants",
    value: "25,847",
    change: { value: "+1,245 this week", type: "increase" as const },
    icon: Users,
    description: "Students enrolled in Smart India Hackathon"
  },
  {
    title: "AI Interactions",
    value: "184,293",
    change: { value: "+18% from last month", type: "increase" as const },
    icon: Brain,
    description: "Total AI chatbot interactions"
  },
  {
    title: "Active Projects",
    value: "3,254",
    change: { value: "+12% from yesterday", type: "increase" as const },
    icon: BookOpen,
    description: "Projects currently being developed"
  },
  {
    title: "Success Rate",
    value: "96.8%",
    change: { value: "+2.3% improvement", type: "increase" as const },
    icon: Activity,
    description: "Platform performance and uptime"
  }
];

const latestNews = [
  {
    id: '1',
    title: 'AI Learning Assistant Enhanced',
    description: 'New machine learning models deployed for better student support across all participating institutions.',
    date: 'Jan 15, 2024',
    priority: 'high' as const,
    category: 'AI Enhancement',
    image: 'https://images.unsplash.com/photo-1704969723938-0c310608d6c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMG5ld3N8ZW58MXx8fHwxNzU4MzEwOTU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    author: 'Dr. Sarah Kumar'
  },
  {
    id: '3',
    title: 'Platform Performance Optimization',
    description: 'Major system upgrades completed successfully. 40% improvement in response times and enhanced user experience.',
    date: 'Jan 14, 2024',
    priority: 'low' as const,
    category: 'Technical',
    image: 'https://images.unsplash.com/photo-1754928661805-ae4279a97218?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzeXN0ZW0lMjBwZXJmb3JtYW5jZSUyMHVwZ3JhZGV8ZW58MXx8fHwxNzU4MzQ5MTY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    author: 'Technical Team'
  }
];

const quickActions = [
  {
    title: "Manage Users",
    description: "Add, edit, or manage user accounts",
    icon: Users,
    action: "users"
  },
  {
    title: "Latest News",
    description: "Create announcements and updates",
    icon: BookOpen,
    action: "news"
  },
  {
    title: "Manage FAQs",
    description: "Update frequently asked questions",
    icon: BookOpen,
    action: "faqs"
  },
  {
    title: "AI Assistant",
    description: "Access the AI chatbot interface",
    icon: Brain,
    action: "chatbot"
  },
  {
    title: "System Settings",
    description: "Configure platform settings",
    icon: Settings,
    action: "settings"
  }
];

interface ParentDashboardProps {
  onNavigate?: (view: string) => void;
}

export function ParentDashboard({ onNavigate }: ParentDashboardProps = {}) {
  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50 dark:bg-red-950/20';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-950/20';
      case 'low': return 'border-l-green-500 bg-green-50 dark:bg-green-950/20';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'AI Enhancement': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'Results': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'Technical': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Welcome to EduBot Portal</h1>
            <p className="text-blue-100">
              Empowering education through AI-powered assistance and innovative learning solutions.
            </p>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Bot className="h-6 w-6" />
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Sparkles className="h-6 w-6" />
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {platformStats.map((stat, index) => (
          <KpiCard
            key={index}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            icon={stat.icon}
            description={stat.description}
          />
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Quick Actions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickActions.map((action, index) => (
              <div
                key={index}
                className="p-4 border border-border rounded-lg hover:shadow-md transition-all duration-200 cursor-pointer hover:border-blue-300 dark:hover:border-blue-700 group"
                onClick={() => onNavigate?.(action.action)}
              >
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-colors">
                    <action.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{action.title}</h3>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Latest News */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">Latest News</h2>
          <Button variant="outline" size="sm" className="text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/20">
            <ExternalLink className="h-4 w-4 mr-2" />
            View All News
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestNews.map((news) => (
            <Card 
              key={news.id} 
              className="group overflow-hidden hover:shadow-xl hover:shadow-blue-100/20 dark:hover:shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 dark:hover:border-blue-800 cursor-pointer"
            >
              {/* Image Thumbnail */}
              <div className="relative overflow-hidden">
                <img 
                  src={news.image} 
                  alt={news.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <Badge className={getCategoryColor(news.category)} variant="secondary">
                    {news.category}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div className="flex space-x-1">
                    <Button 
                      size="icon" 
                      variant="secondary" 
                      className="h-8 w-8 bg-white/90 hover:bg-white text-gray-700 hover:text-blue-600 shadow-sm"
                    >
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button 
                      size="icon" 
                      variant="secondary" 
                      className="h-8 w-8 bg-white/90 hover:bg-white text-gray-700 hover:text-red-600 shadow-sm"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <CardContent className="p-5">
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {news.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/50">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{news.date}</span>
                    </div>
                    <span className="font-medium">{news.author}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

ParentDashboard.displayName = "ParentDashboard";