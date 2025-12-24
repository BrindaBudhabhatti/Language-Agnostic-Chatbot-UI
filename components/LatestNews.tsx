import { useState, useEffect } from "react";
import { Plus, Calendar, Eye, Edit3, Trash2, AlertCircle, Newspaper } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { toast } from "sonner@2.0.3";
import { newsAPI } from "../utils/api";

interface NewsItem {
  id: string;
  title: string;
  content: string;
  category: "announcement" | "update" | "event";
  status: "published" | "draft";
  publishedDate: string;
  views: number;
}

export function LatestNews() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await newsAPI.getAll();
      setNewsItems(response.news || []);
    } catch (error: any) {
      console.error("Failed to load news:", error);
      setError("Failed to load news. Please try again.");
      toast.error("Failed to load news");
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

  const getStatusColor = (status: string) => {
    return status === "published"
      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
  };

  const handleNewsAction = async (newsId: string, action: string) => {
    try {
      if (action === "delete") {
        if (confirm("Are you sure you want to delete this news item?")) {
          await newsAPI.delete(newsId);
          await loadNews();
          toast.success("News deleted successfully");
        }
      } else if (action === "publish") {
        const newsItem = newsItems.find(n => n.id === newsId);
        if (newsItem) {
          await newsAPI.update(newsId, { ...newsItem, status: "published" });
          await loadNews();
          toast.success("News published successfully");
        }
      } else {
        toast.info(`${action} functionality coming soon`);
      }
    } catch (error: any) {
      console.error(`Failed to ${action} news:`, error);
      toast.error(`Failed to ${action} news`);
    }
  };

  const publishedNews = newsItems.filter(item => item.status === "published");

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 p-6 md:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-12">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading news...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 p-6 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Error Alert */}
        {error && (
          <Alert className="border-destructive/50 bg-destructive/10">
            <AlertCircle className="h-4 w-4 text-destructive" />
            <AlertDescription className="text-destructive">
              {error}
              <Button 
                variant="link" 
                size="sm" 
                onClick={loadNews}
                className="ml-2 p-0 h-auto text-destructive underline"
              >
                Try again
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-indigo-100 to-blue-100 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-2xl">
              <Newspaper className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h1 className="text-3xl font-semibold text-foreground">Latest News</h1>
              <p className="text-muted-foreground">
                Stay updated with campus announcements and events
              </p>
            </div>
          </div>
          <Button 
            onClick={() => toast.info("Add news functionality coming soon")}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hidden"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add News
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-0 shadow-md">
            <CardContent className="pt-6">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                  <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-muted-foreground">Total News</p>
                  <p className="text-2xl font-semibold">{newsItems.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardContent className="pt-6">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
                  <Eye className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-muted-foreground">Published</p>
                  <p className="text-2xl font-semibold">{publishedNews.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardContent className="pt-6">
              <div className="flex items-center">
                <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-xl">
                  <Eye className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-muted-foreground">Total Views</p>
                  <p className="text-2xl font-semibold">{publishedNews.reduce((sum, item) => sum + item.views, 0).toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Published News */}
        <div>
          <h2 className="text-xl font-semibold mb-4">All News Updates ({publishedNews.length})</h2>
          <div className="grid gap-4">
            {publishedNews.length === 0 ? (
              <Card className="border-0 shadow-md text-center py-12">
                <CardContent>
                  <Newspaper className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                  <p className="text-muted-foreground">No news available at the moment</p>
                  <p className="text-sm text-muted-foreground mt-2">Check back later for updates</p>
                </CardContent>
              </Card>
            ) : (
              publishedNews.map((item) => (
              <Card key={item.id} className="border-0 shadow-md hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge className={getCategoryColor(item.category)}>
                          {item.category}
                        </Badge>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="h-3.5 w-3.5 mr-1" />
                          {new Date(item.publishedDate).toLocaleDateString('en-US', { 
                            month: 'long', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </div>
                      </div>
                      <CardTitle className="text-xl leading-snug">{item.title}</CardTitle>
                    </div>
                    <div className="flex items-center space-x-2 hidden">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleNewsAction(item.id, "edit")}
                      >
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleNewsAction(item.id, "delete")}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground leading-relaxed">
                    {item.content}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t border-border/50">
                    <div className="flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span>{item.views.toLocaleString()} views</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
