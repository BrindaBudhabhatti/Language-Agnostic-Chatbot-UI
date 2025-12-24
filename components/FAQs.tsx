import { useState, useEffect } from "react";
import { Plus, HelpCircle, Eye, Edit3, Trash2, Search, AlertCircle, Paperclip, Download } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Alert, AlertDescription } from "./ui/alert";
import { toast } from "sonner@2.0.3";
import { faqsAPI } from "../utils/api";

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: "general" | "registration" | "technical";
  views: number;
  pdfAttachment?: {
    name: string;
    url: string;
    size: number;
  };
}

export function FAQs() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadFAQs();
  }, []);

  const loadFAQs = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await faqsAPI.getAll();
      setFaqs(response.faqs || []);
    } catch (error: any) {
      console.error("Failed to load FAQs:", error);
      setError("Failed to load FAQs. Please try again.");
      toast.error("Failed to load FAQs");
    } finally {
      setLoading(false);
    }
  };

  const filteredFAQs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "general":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "registration":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "technical":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };



  const handleFAQAction = async (faqId: string, action: string) => {
    try {
      if (action === "delete") {
        if (confirm("Are you sure you want to delete this FAQ?")) {
          await faqsAPI.delete(faqId);
          await loadFAQs();
          toast.success("FAQ deleted successfully");
        }

      } else {
        toast.info(`${action} functionality coming soon`);
      }
    } catch (error: any) {
      console.error(`Failed to ${action} FAQ:`, error);
      toast.error(`Failed to ${action} FAQ`);
    }
  };

  const allFAQs = filteredFAQs;

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="text-center py-12">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading FAQs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Error Alert */}
      {error && (
        <Alert className="border-destructive/50">
          <AlertCircle className="h-4 w-4 text-destructive" />
          <AlertDescription className="text-destructive">
            {error}
            <Button 
              variant="link" 
              size="sm" 
              onClick={loadFAQs}
              className="ml-2 p-0 h-auto text-destructive underline"
            >
              Try again
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">FAQs Management</h1>
          <p className="text-muted-foreground">
            Manage frequently asked questions for Smart India Hackathon
          </p>
        </div>
        <Button 
          onClick={() => toast.info("Add FAQ functionality coming soon")}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add FAQ
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <HelpCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total FAQs</p>
                <p className="text-2xl font-bold">{faqs.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                <Eye className="h-4 w-4 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Views</p>
                <p className="text-2xl font-bold">{faqs.reduce((sum, faq) => sum + faq.views, 0).toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                <Paperclip className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">With Attachments</p>
                <p className="text-2xl font-bold">{faqs.filter(f => f.pdfAttachment).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search FAQs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* All FAQs */}
      {allFAQs.length > 0 ? (
        <div>
          <h2 className="text-lg font-semibold mb-4">All FAQs ({allFAQs.length})</h2>
          <div className="space-y-4">
            {allFAQs.map((faq) => (
              <Card key={faq.id} className="hover:shadow-lg transition-all duration-200">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center space-x-2">
                        <Badge className={getCategoryColor(faq.category)}>
                          {faq.category}
                        </Badge>
                        {faq.pdfAttachment && (
                          <Badge variant="outline" className="flex items-center space-x-1">
                            <Paperclip className="h-3 w-3" />
                            <span>PDF</span>
                          </Badge>
                        )}
                        <span className="text-sm text-muted-foreground">
                          {faq.views.toLocaleString()} views
                        </span>
                      </div>
                      <CardTitle className="text-lg leading-6">{faq.question}</CardTitle>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleFAQAction(faq.id, "edit")}
                      >
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleFAQAction(faq.id, "delete")}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="answer" className="border-none">
                      <AccordionTrigger className="text-left">
                        View Answer
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                        {faq.pdfAttachment && (
                          <div className="p-3 bg-muted/50 rounded-lg border border-dashed">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded">
                                  <Paperclip className="h-4 w-4 text-red-600 dark:text-red-400" />
                                </div>
                                <div>
                                  <p className="font-medium text-sm">{faq.pdfAttachment.name}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {(faq.pdfAttachment.size / 1024).toFixed(1)} KB
                                  </p>
                                </div>
                              </div>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => window.open(faq.pdfAttachment!.url, '_blank')}
                                className="flex items-center space-x-1"
                              >
                                <Download className="h-3 w-3" />
                                <span>Download</span>
                              </Button>
                            </div>
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <Card className="text-center py-12">
          <CardContent>
            <HelpCircle className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
            <p className="text-muted-foreground">No FAQs found</p>
            <p className="text-sm text-muted-foreground mt-2">
              {searchTerm ? "Try adjusting your search terms" : "Create your first FAQ to get started"}
            </p>
          </CardContent>
        </Card>
      )}


    </div>
  );
}