import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, Globe, BookOpen, Loader2, HelpCircle, ExternalLink, Download, Phone, AlertCircle, Shield, MessageCircle, ThumbsUp, ThumbsDown, Paperclip, FileText, Calendar, DollarSign, Clock, GraduationCap } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { Separator } from "./ui/separator";

interface Message {
  id: string;
  type: "user" | "bot" | "card" | "escalation" | "document";
  content: string;
  timestamp: Date;
  language?: string;
  context?: string;
  suggestions?: string[];
  feedback?: "like" | "dislike" | null;
  attachments?: Array<{
    name: string;
    type: string;
    size: number;
    url?: string;
  }>;
  cardData?: {
    title: string;
    description: string;
    links: Array<{
      label: string;
      url: string;
      type: "download" | "external" | "internal";
    }>;
  };
}

// Multilingual content
const languageContent = {
  english: {
    name: "English",
    welcomeMessage: "Hello! I'm EduBot, your multilingual campus assistant. I can help you with deadlines, forms, timetables, fee details, and more. You can also upload documents for specific guidance. How can I assist you today?",
    quickPrompts: [
      "View Scholarship Deadlines",
      "Exam Timetable",
      "Fee Details",
      "Assignment Submission",
      "Course Registration",
      "Academic Calendar"
    ],
    quickActions: [
      { label: "View Scholarship Deadlines", icon: DollarSign, action: "scholarship-deadlines" },
      { label: "Exam Timetable", icon: Calendar, action: "exam-timetable" },
      { label: "Fee Details", icon: DollarSign, action: "fee-details" },
      { label: "Assignment Deadlines", icon: Clock, action: "assignment-deadlines" },
      { label: "Course Registration", icon: GraduationCap, action: "course-registration" },
      { label: "Academic Calendar", icon: Calendar, action: "academic-calendar" }
    ],
    placeholder: "Ask about deadlines, forms, timetables, or upload documents...",
    privacyText: "Your conversations are private and secure. We do not share your personal information.",
    thinking: "EduBot is thinking...",
    contactSupport: "Contact Admin Support",
    escalationMessage: "I understand you need additional assistance. Let me connect you with our admin team for personalized help.",
    uploadDocument: "Upload Document",
    dragDropText: "Drag and drop files here or click to browse",
    supportedFormats: "Supports PDF, DOC, DOCX, JPG, PNG (Max 10MB)"
  },
  hindi: {
    name: "हिंदी",
    welcomeMessage: "नमस्ते! मैं एडुबॉट हूं, आपका बहुभाषी कैंपस सहायक। मैं आपकी समय सीमा, फॉर्म, समय सारणी, फीस विवरण आदि में मदद कर सकता हूं। आप विशिष्ट मार्गदर्शन के लिए दस्तावेज़ भी अपलोड कर सकते हैं। आज मैं आपकी कैसे सहायता कर सकता हूं?",
    quickPrompts: [
      "छात्रवृत्ति की समय सीमा देखें",
      "परीक्षा समय सारणी",
      "फीस विवरण",
      "असाइनमेंट जमा करना",
      "कोर्स पंजीकरण",
      "शैक्षणिक कैलेंडर"
    ],
    quickActions: [
      { label: "छात्रवृत्ति की समय सीमा देखें", icon: DollarSign, action: "scholarship-deadlines" },
      { label: "परीक्षा समय सारणी", icon: Calendar, action: "exam-timetable" },
      { label: "फीस विवरण", icon: DollarSign, action: "fee-details" },
      { label: "असाइनमेंट की समय सीमा", icon: Clock, action: "assignment-deadlines" },
      { label: "कोर्स पंजीकरण", icon: GraduationCap, action: "course-registration" },
      { label: "शैक्षणिक कैलेंडर", icon: Calendar, action: "academic-calendar" }
    ],
    placeholder: "समय सीमा, फॉर्म, समय सारणी के बारे में पूछें या दस्तावेज़ अपलोड करें...",
    privacyText: "आपकी बातचीत निजी और सुरक्षित है। हम आपकी व्यक्तिगत जानकारी साझा नहीं करते।",
    thinking: "एडुबॉट सोच रहा है...",
    contactSupport: "एडमिन सहायता से संपर्क करें",
    escalationMessage: "मैं समझता हूं कि आपको अतिरिक्त सहायता चाहिए। मैं आपको व्यक्तिगत मदद के लिए हमारी एडमिन टीम से जोड़ता हूं।",
    uploadDocument: "दस्तावेज़ अपलोड करें",
    dragDropText: "फ़ाइलें यहाँ खींचें और छोड़ें या ब्राउज़ करने के लिए क्लिक करें",
    supportedFormats: "PDF, DOC, DOCX, JPG, PNG समर्थित (अधिकतम 10MB)"
  },
  marathi: {
    name: "मराठी",
    welcomeMessage: "नमस्कार! मी एडुबॉट आहे, तुमचा बहुभाषिक कॅम्पस सहाय्यक। मी तुम्हाला अंतिम तारखा, फॉर्म, वेळापत्रक, फी तपशील इत्यादींमध्ये मदत करू शकतो. विशिष्ट मार्गदर्शनासाठी तुम्ही कागदपत्रे देखील अपलोड करू शकता. आज मी तुमची कशी मदत करू शकतो?",
    quickPrompts: [
      "शिष्यवृत्तीच्या अंतिम तारखा पहा",
      "परीक्षा वेळापत्रक",
      "फी तपशील",
      "असाइनमेंट सबमिशन",
      "कोर्स नोंदणी",
      "शैक्षणिक कॅलेंडर"
    ],
    quickActions: [
      { label: "शिष्यवृत्तीच्या अंतिम तारखा पहा", icon: DollarSign, action: "scholarship-deadlines" },
      { label: "परीक्षा वेळापत्रक", icon: Calendar, action: "exam-timetable" },
      { label: "फी तपशील", icon: DollarSign, action: "fee-details" },
      { label: "असाइनमेंटच्या अंतिम तारखा", icon: Clock, action: "assignment-deadlines" },
      { label: "कोर्स नोंदणी", icon: GraduationCap, action: "course-registration" },
      { label: "शैक्षणिक कॅलेंडर", icon: Calendar, action: "academic-calendar" }
    ],
    placeholder: "अंतिम तारखा, फॉर्म, वेळापत्रकाबद्दल विचारा किंवा कागदपत्रे अपलोड करा...",
    privacyText: "तुमचे संभाषण खाजगी आणि सुरक्षित आहे. आम्ही तुमची वैयक्तिक माहिती शेअर करत नाही.",
    thinking: "एडुबॉट विचार करत आहे...",
    contactSupport: "प्रशासन सहाय्याशी संपर्क साधा",
    escalationMessage: "मला समजले आहे की तुम्हाला अतिरिक्त सहाय्य हवे आहे. मी तुम्हाला वैयक्तिक मदतीसाठी आमच्या प्रशासन टीमशी जोडतो.",
    uploadDocument: "कागदपत्र अपलोड करा",
    dragDropText: "फायली येथे ड्रॅग आणि ड्रॉप करा किंवा ब्राउझ करण्यासाठी क्लिक करा",
    supportedFormats: "PDF, DOC, DOCX, JPG, PNG समर्थित (कमाल 10MB)"
  },
  gujarati: {
    name: "ગુજરાતી",
    welcomeMessage: "નમસ્તે! હું એડુબોટ છું, તમારો બહુભાષી કેમ્પસ સહાયક. હું તમને અંતિમ તારીખો, ફોર્મ, સમયપત્રક, ફી વિગતો વગેરેમાં મદદ કરી શકું છું. તમે વિશિષ્ટ માર્ગદર્શન માટે દસ્તાવેજો પણ અપલોડ કરી શકો છો. આજે હું તમારી કેવી રીતે સહાય કરી શકું?",
    quickPrompts: [
      "શિષ્યવૃત્તિની અંતિમ તારીખો જુઓ",
      "પરીક્ષા સમયપત્રક",
      "ફી વિગતો",
      "અસાઇનમેન્ટ સબમિશન",
      "કોર્સ રજિસ્ટ્રેશન",
      "શૈક્ષણિક કેલેન્ડર"
    ],
    quickActions: [
      { label: "શિષ્યવૃત્તિની અંતિમ તારીખો જુઓ", icon: DollarSign, action: "scholarship-deadlines" },
      { label: "પરીક્ષા સમયપત્રક", icon: Calendar, action: "exam-timetable" },
      { label: "ફી વિગતો", icon: DollarSign, action: "fee-details" },
      { label: "અસાઇનમેન્ટની અંતિમ તારીખો", icon: Clock, action: "assignment-deadlines" },
      { label: "કોર્સ રજિસ્ટ્રેશન", icon: GraduationCap, action: "course-registration" },
      { label: "શૈક્ષણિક કેલેન્ડર", icon: Calendar, action: "academic-calendar" }
    ],
    placeholder: "અંતિમ તારીખો, ફોર્મ, સમયપત્રક વિશે પૂછો અથવા દસ્તાવેજો અપલોડ કરો...",
    privacyText: "તમારી વાતચીત ખાનગી અને સુરક્ષિત છે. અમે તમારી વ્યક્તિગત માહિતી શેર કરતા નથી.",
    thinking: "એડુબોટ વિચાર કરી રહ્યું છે...",
    contactSupport: "એડમિન સપોર્ટનો સંપર્ક કરો",
    escalationMessage: "હું સમજું છું કે તમને વધારાની સહાયની જરૂર છે. હું તમને વ્યક્તિગત મદદ માટે અમારી એડમિન ટીમ સાથે જોડીશ.",
    uploadDocument: "દસ્તાવેજ અપલોડ કરો",
    dragDropText: "ફાઇલો અહીં ડ્રેગ અને ડ્રોપ કરો અથવા બ્રાઉઝ કરવા માટે ક્લિક કરો",
    supportedFormats: "PDF, DOC, DOCX, JPG, PNG સપોર્ટેડ (મહત્તમ 10MB)"
  },
  marwadi: {
    name: "मारवाड़ी",
    welcomeMessage: "राम राम! म्हैं एडुबॉट हूं, थारो बहुभाषी कैम्पस सहायक। म्हैं थनै अंतिम तारीखां, फॉर्म, समय सारणी, फीस विवरण आदि में मदद कर सकूं। थे विशिष्ट मार्गदर्शन खातर दस्तावेज भी अपलोड कर सको। आज म्हैं थारी कीकर मदद कर सकूं?",
    quickPrompts: [
      "छात्रवृत्ति री अंतिम तारीखां देखो",
      "परीक्षा समय सारणी",
      "फीस विवरण",
      "असाइनमेंट जमा करणो",
      "कोर्स पंजीकरण",
      "शैक्षणिक कैलेंडर"
    ],
    quickActions: [
      { label: "छात्रवृत्ति री अंतिम तारीखां देखो", icon: DollarSign, action: "scholarship-deadlines" },
      { label: "परीक्षा समय सारणी", icon: Calendar, action: "exam-timetable" },
      { label: "फीस विवरण", icon: DollarSign, action: "fee-details" },
      { label: "असाइनमेंट री अंतिम तारीखां", icon: Clock, action: "assignment-deadlines" },
      { label: "कोर्स पंजीकरण", icon: GraduationCap, action: "course-registration" },
      { label: "शैक्षणिक कैलेंडर", icon: Calendar, action: "academic-calendar" }
    ],
    placeholder: "अंतिम तारीखां, फॉर्म, समय सारणी रे बारे में पूछो या दस्तावेज अपलोड करो...",
    privacyText: "थारी बातचीत निजी अर सुरक्षित है। हम थारी व्यक्तिगत जानकारी साझा नहीं करां।",
    thinking: "एडुबॉट सोच रह्यो है...",
    contactSupport: "एडमिन सहायता सूं संपर्क करो",
    escalationMessage: "म्हैं समझ ग्यो कै थनै अतिरिक्त सहायता चाहिए। म्हैं थनै व्यक्तिगत मदद खातर हमारी एडमिन टीम सूं जोड़ूं।",
    uploadDocument: "दस्तावेज अपलोड करो",
    dragDropText: "फाइलां नै यां खींचो अर छोड़ो या ब्राउज करण खातर क्लिक करो",
    supportedFormats: "PDF, DOC, DOCX, JPG, PNG समर्थित (अधिकतम 10MB)"
  }
};

// FAQ Knowledge Base for campus-specific content
const faqKnowledge = [
  {
    keywords: ["scholarship", "funding", "financial", "aid", "deadlines", "छात्रवृत्ति", "छात्रवृत्ति", "શિષ્યવૃત્તિ", "छात्रवृत्ति"],
    title: "Scholarship Information",
    description: "Available scholarships and application deadlines",
    content: "Current scholarship opportunities include Merit Scholarship (Deadline: March 15), Need-based Aid (Deadline: April 30), and Research Grants (Rolling basis). Check your eligibility and apply through the student portal.",
    links: [
      { label: "Scholarship Portal", url: "/scholarships", type: "internal" as const },
      { label: "Application Form", url: "/downloads/scholarship-form.pdf", type: "download" as const }
    ]
  },
  {
    keywords: ["exam", "examination", "timetable", "schedule", "परीक्षा", "परीक्षा", "પરીક્ષા", "परीक्षा"],
    title: "Exam Timetable",
    description: "Current semester examination schedule",
    content: "Mid-semester exams: March 1-15. Final exams: May 1-20. Practical exams will be scheduled separately. Check your individual timetable on the student portal.",
    links: [
      { label: "View Full Timetable", url: "/exams/timetable", type: "internal" as const },
      { label: "Download PDF", url: "/downloads/exam-timetable.pdf", type: "download" as const }
    ]
  },
  {
    keywords: ["fee", "fees", "payment", "tuition", "due", "फीस", "फीस", "ફી", "फीस"],
    title: "Fee Details",
    description: "Tuition fees and payment information",
    content: "Semester fee: ₹25,000. Payment due: 15th of each month. Online payment available through student portal. Late payment charges apply after due date.",
    links: [
      { label: "Pay Online", url: "/payments", type: "internal" as const },
      { label: "Fee Structure", url: "/downloads/fee-structure.pdf", type: "download" as const }
    ]
  },
  {
    keywords: ["assignment", "submission", "deadline", "project", "असाइनमेंट", "असाइनमेंट", "અસાઇનમેન્ટ", "असाइनमेंट"],
    title: "Assignment Submission",
    description: "How to submit assignments and deadlines",
    content: "Submit assignments through the course portal before 11:59 PM on the due date. Accepted formats: PDF, DOC, DOCX. Late submissions incur penalty.",
    links: [
      { label: "Assignment Portal", url: "/assignments", type: "internal" as const },
      { label: "Submission Guidelines", url: "/downloads/assignment-guidelines.pdf", type: "download" as const }
    ]
  }
];

// Quick actions with contextual responses
const quickActionResponses = {
  "scholarship-deadlines": {
    title: "Scholarship Deadlines",
    description: "Important upcoming scholarship deadlines",
    content: "📅 Merit Scholarship: March 15, 2024\n📅 Need-based Aid: April 30, 2024\n📅 Research Grant: Rolling application\n📅 Sports Scholarship: February 28, 2024\n\nDon't miss these opportunities! Apply early to ensure your application is processed on time.",
    links: [
      { label: "Apply Now", url: "/scholarships", type: "internal" as const },
      { label: "Eligibility Criteria", url: "/downloads/scholarship-eligibility.pdf", type: "download" as const }
    ]
  },
  "exam-timetable": {
    title: "Exam Timetable",
    description: "Current semester examination schedule",
    content: "📚 Mid-sem Exams: March 1-15, 2024\n📚 Final Exams: May 1-20, 2024\n📚 Practical Exams: To be announced\n📚 Viva-voce: Last week of May\n\nAll exams will be conducted in offline mode. Check your individual hall tickets for specific timing and venue details.",
    links: [
      { label: "Download Timetable", url: "/downloads/exam-timetable.pdf", type: "download" as const },
      { label: "Hall Ticket", url: "/exams/hall-ticket", type: "internal" as const }
    ]
  },
  "fee-details": {
    title: "Fee Details",
    description: "Tuition and other fee information",
    content: "💰 Semester Fee: ₹25,000\n💰 Laboratory Fee: ₹3,000\n💰 Library Fee: ₹1,000\n💰 Development Fee: ₹2,000\n💰 Total: ₹31,000\n\nPayment due date: 15th of each month. Online payment available 24/7.",
    links: [
      { label: "Pay Online", url: "/payments", type: "internal" as const },
      { label: "Fee Receipt", url: "/downloads/fee-receipt.pdf", type: "download" as const }
    ]
  },
  "assignment-deadlines": {
    title: "Assignment Deadlines",
    description: "Upcoming assignment submission deadlines",
    content: "📝 Data Structures Assignment 3: February 25, 2024\n📝 Web Development Project: March 5, 2024\n📝 Database Systems Lab Report: March 10, 2024\n📝 Software Engineering Case Study: March 15, 2024\n\nSubmit through the course portal before 11:59 PM on due date.",
    links: [
      { label: "Submit Assignment", url: "/assignments", type: "internal" as const },
      { label: "Guidelines", url: "/downloads/assignment-guidelines.pdf", type: "download" as const }
    ]
  },
  "course-registration": {
    title: "Course Registration",
    description: "Register for next semester courses",
    content: "📚 Registration Period: January 15-31, 2024\n📚 Add/Drop Period: February 1-7, 2024\n📚 Late Registration: February 8-14, 2024 (with penalty)\n📚 Minimum Credits: 18\n📚 Maximum Credits: 24\n\nConsult your academic advisor before registration.",
    links: [
      { label: "Register Now", url: "/courses/register", type: "internal" as const },
      { label: "Course Catalog", url: "/downloads/course-catalog.pdf", type: "download" as const }
    ]
  },
  "academic-calendar": {
    title: "Academic Calendar",
    description: "Important academic dates and events",
    content: "📅 Semester Start: January 8, 2024\n📅 Mid-sem Break: March 20-25, 2024\n📅 Semester End: May 25, 2024\n📅 Summer Break: May 26 - July 15, 2024\n📅 Next Semester: July 16, 2024\n\nStay updated with all important academic dates.",
    links: [
      { label: "Full Calendar", url: "/academic-calendar", type: "internal" as const },
      { label: "Download PDF", url: "/downloads/academic-calendar.pdf", type: "download" as const }
    ]
  }
};

const contextualResponses = {
  followUps: {
    scholarship: [
      "What documents do I need for scholarship application?",
      "Can I apply for multiple scholarships?",
      "When will scholarship results be announced?"
    ],
    exam: [
      "Where can I find my hall ticket?",
      "What items are allowed in the exam hall?",
      "How can I apply for exam re-evaluation?"
    ],
    fee: [
      "Can I pay fees in installments?",
      "What are the late payment charges?",
      "How to get a fee refund?"
    ],
    assignment: [
      "What format should I use for submission?",
      "Can I submit assignments after the deadline?",
      "How to check assignment grades?"
    ]
  }
};

function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("english");
  const [isLoading, setIsLoading] = useState(false);
  const [showEscalation, setShowEscalation] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Initialize with welcome message
    const currentLang = languageContent[selectedLanguage as keyof typeof languageContent] || languageContent.english;
    const welcomeMessage: Message = {
      id: "welcome",
      type: "bot",
      content: currentLang.welcomeMessage,
      timestamp: new Date(),
      language: selectedLanguage,
      suggestions: currentLang.quickPrompts
    };
    setMessages([welcomeMessage]);
  }, [selectedLanguage]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const findFAQMatch = (userMessage: string): typeof faqKnowledge[0] | null => {
    const messageLower = userMessage.toLowerCase();
    return faqKnowledge.find(faq => 
      faq.keywords.some(keyword => messageLower.includes(keyword.toLowerCase()))
    ) || null;
  };

  const getContextualSuggestions = (userMessage: string): string[] => {
    const messageLower = userMessage.toLowerCase();
    
    if (messageLower.includes('scholarship') || messageLower.includes('funding')) {
      return contextualResponses.followUps.scholarship;
    }
    if (messageLower.includes('exam') || messageLower.includes('test')) {
      return contextualResponses.followUps.exam;
    }
    if (messageLower.includes('fee') || messageLower.includes('payment')) {
      return contextualResponses.followUps.fee;
    }
    if (messageLower.includes('assignment') || messageLower.includes('submission')) {
      return contextualResponses.followUps.assignment;
    }
    
    return ["Tell me about scholarship deadlines", "Show exam timetable", "What are the fee details?"];
  };

  const handleQuickAction = (action: string) => {
    const response = quickActionResponses[action as keyof typeof quickActionResponses];
    if (response) {
      const userMessage: Message = {
        id: Date.now().toString(),
        type: "user",
        content: `Show me ${response.title.toLowerCase()}`,
        timestamp: new Date(),
        language: selectedLanguage
      };

      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "card",
        content: response.content,
        timestamp: new Date(),
        language: selectedLanguage,
        suggestions: getContextualSuggestions(response.title),
        cardData: {
          title: response.title,
          description: response.description,
          links: response.links
        }
      };

      setMessages(prev => [...prev, userMessage, botResponse]);
    }
  };

  const generateBotResponse = (userMessage: string, context: string[], attachments?: Message['attachments']): Message => {
    const faqMatch = findFAQMatch(userMessage);
    const currentLang = languageContent[selectedLanguage as keyof typeof languageContent] || languageContent.english;
    
    // Check if this seems like a complex query that might need human help
    const complexKeywords = ['problem', 'issue', 'help', 'support', 'error', 'stuck', 'difficult'];
    const needsEscalation = complexKeywords.some(keyword => 
      userMessage.toLowerCase().includes(keyword)
    ) && !faqMatch;

    if (faqMatch) {
      // Return card-style response for FAQ matches
      return {
        id: (Date.now() + 1).toString(),
        type: "card",
        content: faqMatch.content,
        timestamp: new Date(),
        language: selectedLanguage,
        suggestions: getContextualSuggestions(userMessage),
        cardData: {
          title: faqMatch.title,
          description: faqMatch.description,
          links: faqMatch.links
        }
      };
    }

    // Handle document uploads
    if (attachments && attachments.length > 0) {
      const fileTypes = attachments.map(file => file.type).join(', ');
      return {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: `I've received your document(s): ${attachments.map(f => f.name).join(', ')}. I can help you with:\n\n• Understanding form requirements\n• Filling out applications\n• Checking deadlines\n• Finding submission procedures\n\nWhat specific information do you need about these documents?`,
        timestamp: new Date(),
        language: selectedLanguage,
        suggestions: ["Help me fill this form", "What are the requirements?", "When is the deadline?", "Where do I submit this?"]
      };
    }

    if (needsEscalation) {
      // Show escalation option
      setTimeout(() => setShowEscalation(true), 1000);
    }

    // Context-aware responses based on conversation history
    let response = "";
    if (context.some(ctx => ctx.includes('scholarship'))) {
      response = "Building on our previous discussion about scholarships, here's additional information that might be helpful...";
    } else if (context.some(ctx => ctx.includes('exam'))) {
      response = "Following up on the exam information we discussed, let me provide more details...";
    } else {
      const responses = [
        "That's an excellent question! As your campus assistant, here's what you need to know...",
        "I'm here to help you succeed! Based on your query about campus life...",
        "Great question about student services! EduBot is designed to assist with...",
        "I'm glad you're staying proactive about your academics! Here's what I can tell you..."
      ];
      response = responses[Math.floor(Math.random() * responses.length)];
    }

    return {
      id: (Date.now() + 1).toString(),
      type: "bot",
      content: response,
      timestamp: new Date(),
      language: selectedLanguage,
      suggestions: getContextualSuggestions(userMessage)
    };
  };

  const handleFileUpload = (files: FileList) => {
    const validFiles = Array.from(files).filter(file => {
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png'];
      const maxSize = 10 * 1024 * 1024; // 10MB
      return validTypes.includes(file.type) && file.size <= maxSize;
    });

    if (validFiles.length > 0) {
      setUploadedFiles(prev => [...prev, ...validFiles]);
      
      // Create a message for the uploaded files
      const attachments = validFiles.map(file => ({
        name: file.name,
        type: file.type,
        size: file.size,
        url: URL.createObjectURL(file)
      }));

      const fileMessage: Message = {
        id: Date.now().toString(),
        type: "user",
        content: `Uploaded ${validFiles.length} document(s): ${validFiles.map(f => f.name).join(', ')}`,
        timestamp: new Date(),
        language: selectedLanguage,
        attachments
      };

      setMessages(prev => [...prev, fileMessage]);
      
      // Generate bot response for file upload
      setTimeout(() => {
        const context = messages.slice(-5).map(msg => msg.content);
        const botResponse = generateBotResponse("document upload", context, attachments);
        setMessages(prev => [...prev, botResponse]);
      }, 1000);
    }
  };

  const handleSendMessage = async (messageContent: string = currentMessage) => {
    if (!messageContent.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: messageContent.trim(),
      timestamp: new Date(),
      language: selectedLanguage
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage("");
    setIsLoading(true);

    // Simulate API delay
    setTimeout(() => {
      const context = messages.slice(-5).map(msg => msg.content);
      const botResponse = generateBotResponse(messageContent.trim(), context);
      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    }, 1000);
  };

  const handleFeedback = (messageId: string, feedback: "like" | "dislike") => {
    setMessages(prev => 
      prev.map(msg => 
        msg.id === messageId ? { ...msg, feedback } : msg
      )
    );
    
    // Log feedback for admin analytics (would be sent to backend in real implementation)
    console.log("Feedback logged:", { messageId, feedback, timestamp: new Date() });
  };

  const handleEscalation = () => {
    const escalationMessage: Message = {
      id: Date.now().toString(),
      type: "escalation",
      content: languageContent[selectedLanguage as keyof typeof languageContent]?.escalationMessage || languageContent.english.escalationMessage,
      timestamp: new Date(),
      language: selectedLanguage
    };
    
    setMessages(prev => [...prev, escalationMessage]);
    setShowEscalation(false);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const currentLang = languageContent[selectedLanguage as keyof typeof languageContent] || languageContent.english;

  const renderMessageContent = (message: Message) => {
    if (message.type === "card" && message.cardData) {
      return (
        <div className="space-y-4">
          <Card className="border-blue-200 dark:border-blue-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-blue-700 dark:text-blue-300 flex items-center">
                <BookOpen className="h-4 w-4 mr-2" />
                {message.cardData.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{message.cardData.description}</p>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
              
              {message.cardData.links.length > 0 && (
                <div className="space-y-2">
                  <Separator />
                  <div className="flex flex-wrap gap-2">
                    {message.cardData.links.map((link, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="h-8 text-xs"
                        onClick={() => window.open(link.url, '_blank')}
                      >
                        {link.type === "download" && <Download className="h-3 w-3 mr-1" />}
                        {link.type === "external" && <ExternalLink className="h-3 w-3 mr-1" />}
                        {link.type === "internal" && <BookOpen className="h-3 w-3 mr-1" />}
                        {link.label}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      );
    }

    if (message.type === "escalation") {
      return (
        <div className="space-y-3">
          <Alert className="border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/20">
            <MessageCircle className="h-4 w-4" />
            <AlertDescription className="text-orange-800 dark:text-orange-200">
              {message.content}
            </AlertDescription>
          </Alert>
          <Button 
            variant="outline" 
            size="sm" 
            className="border-orange-300 text-orange-700 hover:bg-orange-50 dark:border-orange-700 dark:text-orange-300 dark:hover:bg-orange-900/20"
            onClick={handleEscalation}
          >
            <Phone className="h-3 w-3 mr-2" />
            {currentLang.contactSupport}
          </Button>
        </div>
      );
    }

    if (message.attachments && message.attachments.length > 0) {
      return (
        <div className="space-y-3">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
          <div className="space-y-2">
            {message.attachments.map((file, index) => (
              <div key={index} className="flex items-center space-x-2 p-2 bg-muted rounded-lg">
                <FileText className="h-4 w-4 text-blue-600" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(1)} MB</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>;
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900">
      {/* Header - Optimized for mobile */}
      <div className="border-b border-border bg-card/80 backdrop-blur-sm shadow-sm">
        <div className="px-3 md:px-6 py-2 md:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 md:space-x-3 min-w-0 flex-1">
              <Avatar className="h-8 w-8 md:h-10 md:w-10 shrink-0">
                <AvatarFallback className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
                  <Bot className="h-4 w-4 md:h-5 md:w-5" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-foreground text-sm md:text-base truncate">EduBot – Your Campus Assistant</h2>
                <div className="text-xs md:text-sm text-muted-foreground flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse shrink-0"></div>
                  <span className="truncate">Ask about deadlines, forms, timetables, and more in your preferred language</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-1 md:space-x-2 shrink-0">
              <Badge variant="secondary" className="bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 text-blue-700 dark:text-blue-300 text-xs">
                <Sparkles className="h-3 w-3 mr-1" />
                <span className="hidden sm:inline">AI Powered</span>
                <span className="sm:hidden">AI</span>
              </Badge>
              
              <Badge variant="outline" className="border-green-300 text-green-700 dark:border-green-700 dark:text-green-300 text-xs">
                <Globe className="h-3 w-3 mr-1" />
                {currentLang.name}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Banner - Smaller on mobile */}
      <div className="px-3 md:px-6 py-1 md:py-2 bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-800">
        <div className="flex items-center text-xs text-blue-700 dark:text-blue-300">
          <Shield className="h-3 w-3 mr-2 shrink-0" />
          <span className="truncate">{currentLang.privacyText}</span>
        </div>
      </div>

      {/* Messages Area - Optimized padding for mobile */}
      <ScrollArea className="flex-1 px-3 md:px-6">
        <div className="py-3 md:py-6 space-y-4 md:space-y-6 max-w-4xl mx-auto">
          {messages.map((message) => (
            <div key={message.id}>
              <div
                className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex max-w-[85%] md:max-w-[80%] ${message.type === "user" ? "flex-row-reverse" : "flex-row"} items-start space-x-2 md:space-x-3`}>
                  <Avatar className="h-6 w-6 md:h-8 md:w-8 shrink-0">
                    <AvatarFallback className={
                      message.type === "user" 
                        ? "bg-gradient-to-r from-gray-500 to-gray-600 text-white"
                        : "bg-gradient-to-r from-blue-500 to-indigo-500 text-white"
                    }>
                      {message.type === "user" ? (
                        <User className="h-3 w-3 md:h-4 md:w-4" />
                      ) : (
                        <Bot className="h-3 w-3 md:h-4 md:w-4" />
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`${message.type === "user" ? "mr-2 md:mr-3" : "ml-2 md:ml-3"}`}>
                    <Card className={`${
                      message.type === "user"
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-600"
                        : "bg-card"
                    }`}>
                      <CardContent className="p-3 md:p-4">
                        {renderMessageContent(message)}
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs opacity-70">
                            {formatTime(message.timestamp)}
                          </span>
                          {message.type === "bot" && (
                            <div className="flex items-center space-x-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                                onClick={() => handleFeedback(message.id, "like")}
                              >
                                <ThumbsUp className={`h-3 w-3 ${message.feedback === "like" ? "text-green-600" : "text-muted-foreground"}`} />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                                onClick={() => handleFeedback(message.id, "dislike")}
                              >
                                <ThumbsDown className={`h-3 w-3 ${message.feedback === "dislike" ? "text-red-600" : "text-muted-foreground"}`} />
                              </Button>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Suggestions */}
                    {message.suggestions && message.suggestions.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {message.suggestions.map((suggestion, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            className="text-xs h-7 mr-1 mb-1"
                            onClick={() => handleSendMessage(suggestion)}
                            disabled={isLoading}
                          >
                            {suggestion}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Loading indicator */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-2 md:space-x-3 max-w-[80%]">
                <Avatar className="h-6 w-6 md:h-8 md:w-8 shrink-0">
                  <AvatarFallback className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
                    <Bot className="h-3 w-3 md:h-4 md:w-4" />
                  </AvatarFallback>
                </Avatar>
                <Card className="bg-card ml-2 md:ml-3">
                  <CardContent className="p-3 md:p-4">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span className="text-sm text-muted-foreground">{currentLang.thinking}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Escalation Prompt */}
          {showEscalation && (
            <div className="flex justify-center">
              <Alert className="max-w-md border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/20">
                <HelpCircle className="h-4 w-4" />
                <AlertDescription className="text-orange-800 dark:text-orange-200">
                  Need more help? Our admin team can provide personalized assistance.
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-2 w-full border-orange-300 text-orange-700 hover:bg-orange-100 dark:border-orange-700 dark:text-orange-300 dark:hover:bg-orange-900/30"
                    onClick={handleEscalation}
                  >
                    <Phone className="h-3 w-3 mr-2" />
                    {currentLang.contactSupport}
                  </Button>
                </AlertDescription>
              </Alert>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Quick Actions - Show on initial load */}
      {messages.length <= 1 && (
        <div className="px-3 md:px-6 py-3 md:py-4 border-t border-border bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-sm font-medium text-foreground mb-3 flex items-center">
              <BookOpen className="h-4 w-4 mr-2" />
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {currentLang.quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="text-xs justify-start h-auto py-2 px-3 whitespace-normal text-left"
                  onClick={() => handleQuickAction(action.action)}
                  disabled={isLoading}
                >
                  <action.icon className="h-3 w-3 mr-2 shrink-0" />
                  <span className="truncate">{action.label}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Input Area - Optimized for mobile */}
      <div className="border-t border-border bg-card">
        <div className="px-3 md:px-6 py-3 md:py-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-end space-x-2 md:space-x-3">
              {/* Language Selector - Smaller on mobile */}
              <div className="flex items-center gap-1 md:gap-2">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                  <SelectTrigger className="w-20 md:w-28 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">EN</SelectItem>
                    <SelectItem value="hindi">हि</SelectItem>
                    <SelectItem value="marathi">मर</SelectItem>
                    <SelectItem value="gujarati">ગુ</SelectItem>
                    <SelectItem value="marwadi">मा</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1">
                <div className="relative">
                  <Input
                    value={currentMessage}
                    onChange={(e) => setCurrentMessage(e.target.value)}
                    placeholder={currentLang.placeholder}
                    className="pr-20 text-sm md:text-base"
                    onKeyPress={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    disabled={isLoading}
                  />
                  <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center space-x-1">
                    <input
                      type="file"
                      ref={fileInputRef}
                      multiple
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
                      className="hidden"
                    />
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isLoading}
                    >
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => handleSendMessage()}
                      disabled={!currentMessage.trim() || isLoading}
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* File upload area hint */}
            <div className="mt-2 text-xs text-muted-foreground text-center">
              {currentLang.supportedFormats}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Chatbot.displayName = "Chatbot";

export default Chatbot;