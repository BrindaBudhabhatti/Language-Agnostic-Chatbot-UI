import { useState } from "react";
import { Search, Send, Download, CheckCircle, Clock, MoreVertical } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb";
import { toast } from "sonner@2.0.3";

interface Message {
  id: string;
  text: string;
  timestamp: string;
  sender: 'student' | 'admin';
  senderName: string;
}

interface Conversation {
  id: string;
  studentName: string;
  studentId: string;
  department: string;
  avatar?: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  status: 'active' | 'resolved';
  messages: Message[];
}

const mockConversations: Conversation[] = [
  {
    id: '1',
    studentName: 'Ravi Kumar',
    studentId: 'STU001',
    department: 'Computer Science',
    lastMessage: 'Can you help me with course registration?',
    timestamp: '2024-03-15T10:30:00Z',
    unreadCount: 2,
    status: 'active',
    messages: [
      {
        id: '1',
        text: 'Hello! I need help with course registration for next semester.',
        timestamp: '2024-03-15T10:00:00Z',
        sender: 'student',
        senderName: 'Ravi Kumar'
      },
      {
        id: '2',
        text: 'Hello Ravi! I\'d be happy to help you with course registration. What specific assistance do you need?',
        timestamp: '2024-03-15T10:15:00Z',
        sender: 'admin',
        senderName: 'Admin User'
      },
      {
        id: '3',
        text: 'Can you help me with course registration?',
        timestamp: '2024-03-15T10:30:00Z',
        sender: 'student',
        senderName: 'Ravi Kumar'
      }
    ]
  },
  {
    id: '2',
    studentName: 'Priya Sharma',
    studentId: 'STU002',
    department: 'Electrical Engineering',
    lastMessage: 'Thank you for your help!',
    timestamp: '2024-03-15T09:45:00Z',
    unreadCount: 0,
    status: 'resolved',
    messages: [
      {
        id: '1',
        text: 'I have a question about my transcript.',
        timestamp: '2024-03-15T09:00:00Z',
        sender: 'student',
        senderName: 'Priya Sharma'
      },
      {
        id: '2',
        text: 'I can help you with transcript-related queries. What do you need to know?',
        timestamp: '2024-03-15T09:30:00Z',
        sender: 'admin',
        senderName: 'Admin User'
      },
      {
        id: '3',
        text: 'Thank you for your help!',
        timestamp: '2024-03-15T09:45:00Z',
        sender: 'student',
        senderName: 'Priya Sharma'
      }
    ]
  },
  {
    id: '3',
    studentName: 'Amit Patel',
    studentId: 'STU003',
    department: 'Mechanical Engineering',
    lastMessage: 'When will the results be announced?',
    timestamp: '2024-03-15T08:20:00Z',
    unreadCount: 1,
    status: 'active',
    messages: [
      {
        id: '1',
        text: 'When will the results be announced?',
        timestamp: '2024-03-15T08:20:00Z',
        sender: 'student',
        senderName: 'Amit Patel'
      }
    ]
  },
  {
    id: '4',
    studentName: 'Sneha Gupta',
    studentId: 'STU004',
    department: 'Physics',
    lastMessage: 'How can I apply for scholarship?',
    timestamp: '2024-03-14T16:30:00Z',
    unreadCount: 3,
    status: 'active',
    messages: [
      {
        id: '1',
        text: 'How can I apply for scholarship?',
        timestamp: '2024-03-14T16:30:00Z',
        sender: 'student',
        senderName: 'Sneha Gupta'
      }
    ]
  },
  {
    id: '5',
    studentName: 'Rohit Singh',
    studentId: 'STU005',
    department: 'Mathematics',
    lastMessage: 'Problem resolved, thank you!',
    timestamp: '2024-03-14T14:15:00Z',
    unreadCount: 0,
    status: 'resolved',
    messages: [
      {
        id: '1',
        text: 'I need help with fee payment.',
        timestamp: '2024-03-14T13:00:00Z',
        sender: 'student',
        senderName: 'Rohit Singh'
      },
      {
        id: '2',
        text: 'I can guide you through the fee payment process. Let me help you.',
        timestamp: '2024-03-14T13:45:00Z',
        sender: 'admin',
        senderName: 'Admin User'
      },
      {
        id: '3',
        text: 'Problem resolved, thank you!',
        timestamp: '2024-03-14T14:15:00Z',
        sender: 'student',
        senderName: 'Rohit Singh'
      }
    ]
  }
];

export function Conversations() {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessage, setNewMessage] = useState('');

  const filteredConversations = conversations.filter(conv =>
    conv.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const message: Message = {
      id: Date.now().toString(),
      text: newMessage,
      timestamp: new Date().toISOString(),
      sender: 'admin',
      senderName: 'Admin User'
    };

    const updatedConversations = conversations.map(conv => {
      if (conv.id === selectedConversation.id) {
        return {
          ...conv,
          messages: [...conv.messages, message],
          lastMessage: newMessage,
          timestamp: new Date().toISOString()
        };
      }
      return conv;
    });

    setConversations(updatedConversations);
    setSelectedConversation({
      ...selectedConversation,
      messages: [...selectedConversation.messages, message]
    });
    setNewMessage('');
    toast.success('Message sent successfully');
  };

  const handleMarkAsResolved = () => {
    if (!selectedConversation) return;

    const updatedConversations = conversations.map(conv => {
      if (conv.id === selectedConversation.id) {
        return { ...conv, status: 'resolved' as const, unreadCount: 0 };
      }
      return conv;
    });

    setConversations(updatedConversations);
    setSelectedConversation({ ...selectedConversation, status: 'resolved', unreadCount: 0 });
    toast.success('Conversation marked as resolved');
  };

  const handleExportChat = () => {
    if (!selectedConversation) return;
    
    const chatData = {
      student: selectedConversation.studentName,
      studentId: selectedConversation.studentId,
      department: selectedConversation.department,
      messages: selectedConversation.messages,
      exportedAt: new Date().toISOString()
    };
    
    console.log('Exporting chat:', chatData);
    toast.success('Chat exported successfully');
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="p-6 space-y-6 h-full">
      {/* Breadcrumbs */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#" onClick={() => {}}>Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Conversations</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div>
        <h1>Conversations</h1>
        <p className="text-muted-foreground">Manage student conversations and support requests</p>
      </div>

      {/* Main Content */}
      <div className="flex gap-6 h-[calc(100vh-200px)]">
        {/* Left Sidebar - Conversations List */}
        <Card className="w-80 flex flex-col">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Conversations</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-full">
              <div className="space-y-1 p-4 pt-0">
                {filteredConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedConversation?.id === conversation.id
                        ? 'bg-primary/10 border border-primary/20'
                        : 'hover:bg-muted/50'
                    }`}
                    onClick={() => setSelectedConversation(conversation)}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={conversation.avatar} />
                        <AvatarFallback>
                          {conversation.studentName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium truncate">{conversation.studentName}</h4>
                          <div className="flex items-center gap-1">
                            {conversation.unreadCount > 0 && (
                              <Badge className="bg-primary text-primary-foreground text-xs">
                                {conversation.unreadCount}
                              </Badge>
                            )}
                            <Badge variant={conversation.status === 'resolved' ? 'default' : 'secondary'}>
                              {conversation.status === 'resolved' ? (
                                <CheckCircle className="h-3 w-3 mr-1" />
                              ) : (
                                <Clock className="h-3 w-3 mr-1" />
                              )}
                              {conversation.status}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{conversation.department}</p>
                        <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                        <p className="text-xs text-muted-foreground mt-1">{formatDate(conversation.timestamp)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Right Panel - Chat Interface */}
        <Card className="flex-1 flex flex-col">
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <CardHeader className="pb-4 border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={selectedConversation.avatar} />
                      <AvatarFallback>
                        {selectedConversation.studentName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{selectedConversation.studentName}</h3>
                      <p className="text-sm text-muted-foreground">
                        {selectedConversation.studentId} • {selectedConversation.department}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleMarkAsResolved}
                      disabled={selectedConversation.status === 'resolved'}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark as Resolved
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleExportChat}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export Chat
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Student Profile</DropdownMenuItem>
                        <DropdownMenuItem>Archive Conversation</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Delete Conversation</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 p-4">
                <ScrollArea className="h-full">
                  <div className="space-y-4">
                    {selectedConversation.messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[70%] rounded-lg p-3 ${
                            message.sender === 'admin'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          <p className="text-sm">{message.text}</p>
                          <p className={`text-xs mt-1 ${
                            message.sender === 'admin' ? 'text-primary-foreground/70' : 'text-muted-foreground/70'
                          }`}>
                            {formatTime(message.timestamp)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>

              {/* Message Input */}
              <div className="p-4 border-t">
                <div className="flex gap-2">
                  <Textarea
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    className="flex-1 min-h-[40px] max-h-[120px]"
                    rows={1}
                  />
                  <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <h3 className="font-semibold mb-2">No Conversation Selected</h3>
                <p className="text-muted-foreground">
                  Select a conversation from the sidebar to start chatting
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}