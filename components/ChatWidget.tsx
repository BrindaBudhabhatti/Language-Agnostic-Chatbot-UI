import { useState } from "react";
import { MessageSquare, X, Send, Paperclip, Download, Globe } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ScrollArea } from "./ui/scroll-area";

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  language?: 'en' | 'hi';
}

interface ChatWidgetProps {
  position?: 'bottom-right' | 'bottom-left';
}

const mockMessages: ChatMessage[] = [
  {
    id: '1',
    text: 'Hello! How can I help you with your education queries today?',
    sender: 'bot',
    timestamp: new Date(),
    language: 'en'
  },
  {
    id: '2', 
    text: 'मुझे प्रवेश की जानकारी चाहिए',
    sender: 'user',
    timestamp: new Date(),
    language: 'hi'
  },
  {
    id: '3',
    text: 'मैं आपको प्रवेश प्रक्रिया के बारे में बता सकता हूं। कृपया बताएं कि आप किस कोर्स में रुचि रखते हैं?',
    sender: 'bot',
    timestamp: new Date(),
    language: 'hi'
  }
];

const quickChips = [
  'Admission Process',
  'Fee Structure',
  'Scholarships',
  'Course Details',
  'Contact Support'
];

export function ChatWidget({ position = 'bottom-right' }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
  const [inputValue, setInputValue] = useState('');
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [isTyping, setIsTyping] = useState(false);

  const positionClasses = {
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4'
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
      language
    };
    
    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
    
    // Simulate bot typing
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: language === 'hi' 
          ? 'मैं आपकी मदद करने की कोशिश कर रहा हूं। कृपया थोड़ा इंतजार करें।'
          : 'I understand your query. Let me help you with that.',
        sender: 'bot',
        timestamp: new Date(),
        language
      };
      setMessages(prev => [...prev, botResponse]);
    }, 2000);
  };

  const handleQuickChip = (chip: string) => {
    setInputValue(chip);
  };

  if (!isOpen) {
    return (
      <div className={`fixed ${positionClasses[position]} z-50`}>
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className="rounded-full h-14 w-14 bg-primary hover:bg-primary/90 shadow-lg"
        >
          <MessageSquare className="h-6 w-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className={`fixed ${positionClasses[position]} z-50`}>
      <Card className="w-96 h-[500px] shadow-2xl flex flex-col">
        <CardHeader className="p-4 bg-primary text-primary-foreground flex flex-row items-center justify-between">
          <div className="flex items-center space-x-2">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-primary-foreground text-primary text-sm">
                EB
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-sm">EduBot Assistant</CardTitle>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-xs opacity-90">Online</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Select value={language} onValueChange={(value: 'en' | 'hi') => setLanguage(value)}>
              <SelectTrigger className="w-20 h-8 bg-primary-foreground text-primary text-xs">
                <Globe className="h-3 w-3" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">EN</SelectItem>
                <SelectItem value="hi">हिं</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8 p-0 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="flex-1 p-0 flex flex-col">
          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg text-sm ${
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground'
                    }`}
                  >
                    {message.text}
                    <div className="flex items-center justify-end mt-1">
                      <span className="text-xs opacity-70">
                        {message.timestamp.toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                      {message.sender === 'user' && (
                        <div className="ml-1 text-xs">✓✓</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-muted text-foreground p-3 rounded-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Quick Action Chips */}
          <div className="p-4 border-t border-border">
            <div className="flex flex-wrap gap-2 mb-3">
              {quickChips.slice(0, 3).map((chip) => (
                <Badge
                  key={chip}
                  variant="secondary"
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground text-xs"
                  onClick={() => handleQuickChip(chip)}
                >
                  {chip}
                </Badge>
              ))}
            </div>
            
            {/* Input */}
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Input
                placeholder={language === 'hi' ? 'अपना संदेश लिखें...' : 'Type your message...'}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 h-8"
              />
              <Button
                onClick={handleSendMessage}
                size="sm"
                className="h-8 w-8 p-0"
                disabled={!inputValue.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex justify-between items-center mt-2">
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
                <Download className="h-3 w-3 mr-1" />
                Download transcript
              </Button>
              <span className="text-xs text-muted-foreground">
                Powered by Gov. Rajasthan
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}