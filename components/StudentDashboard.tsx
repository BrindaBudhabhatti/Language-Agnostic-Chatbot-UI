import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { MessageSquare, GraduationCap, Newspaper, Calendar, ArrowRight, Sparkles } from "lucide-react";
import { newsAPI } from "../utils/api";

interface StudentDashboardProps {
  userName: string;
  userDepartment: string;
  studentId?: string;
  year?: number;
  course?: string;
  onNavigate?: (view: string) => void;
}

interface NewsItem {
  id: string;
  title: string;
  content: string;
  category: "announcement" | "update" | "event";
  status: "published" | "draft";
  publishedDate: string;
  views: number;
}

export function StudentDashboard({ 
  userName, 
  userDepartment, 
  studentId, 
  year, 
  course,
  onNavigate 
}: StudentDashboardProps) {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      setLoading(true);
      const response = await newsAPI.getAll();
      const publishedNews = (response.news || []).filter((item: NewsItem) => item.status === "published");
      setNewsItems(publishedNews.slice(0, 3)); // Get only top 3 news items
    } catch (error: any) {
      console.error("Failed to load news:", error);
      setNewsItems([]);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "announcement":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
      case "update":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
      case "event":
        return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 p-6 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Student Info Card */}
        <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 h-2"></div>
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-2xl">
                  <GraduationCap className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <CardTitle className="text-2xl mb-1">Welcome back, {userName}!</CardTitle>
                  <CardDescription className="text-base">
                    Your academic portal for success
                  </CardDescription>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <p className="text-sm text-muted-foreground mb-1">Student Name</p>
                <p className="font-semibold text-foreground">{userName}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <p className="text-sm text-muted-foreground mb-1">Branch</p>
                <p className="font-semibold text-foreground">{userDepartment}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <p className="text-sm text-muted-foreground mb-1">Enrollment Number</p>
                <p className="font-semibold text-foreground">{studentId || "N/A"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Assistant CTA Card */}
        <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer" onClick={() => onNavigate?.("chatbot")}>
          <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 h-2"></div>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-4 bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900/30 dark:to-amber-900/30 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <MessageSquare className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1 flex items-center">
                    AI Assistant
                    <Sparkles className="ml-2 h-5 w-5 text-amber-500 animate-pulse" />
                  </h3>
                  <p className="text-muted-foreground">
                    Get instant help with your queries from EduBot
                  </p>
                </div>
              </div>
              <Button 
                size="lg"
                className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 group-hover:translate-x-1 transition-transform duration-300"
              >
                Start Chat
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Latest News Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-indigo-100 to-blue-100 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-xl">
                <Newspaper className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h2 className="text-2xl font-semibold">Latest News</h2>
            </div>
            <Button 
              variant="outline" 
              onClick={() => onNavigate?.("news")}
              className="hover:bg-indigo-50 dark:hover:bg-indigo-900/20"
            >
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading news...</p>
            </div>
          ) : newsItems.length === 0 ? (
            <Card className="border-0 shadow-md">
              <CardContent className="text-center py-12">
                <Newspaper className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-muted-foreground">No news available at the moment</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {newsItems.map((item) => (
                <Card 
                  key={item.id} 
                  className="overflow-hidden border-0 shadow-md hover:shadow-lg transition-all duration-300 group cursor-pointer"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge className={getCategoryColor(item.category)}>
                            {item.category}
                          </Badge>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Calendar className="h-3.5 w-3.5 mr-1" />
                            {new Date(item.publishedDate).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric' 
                            })}
                          </div>
                        </div>
                        <CardTitle className="text-lg leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {item.title}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed line-clamp-2">
                      {item.content}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
