import { useState, useRef, useEffect } from "react";
import { Card } from "./Card";
import { Button } from "./Button";
import { Send } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
}

interface ChatViewProps {
  sessionId: string | null;
}

export function ChatView({ sessionId }: ChatViewProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your SkillGuard AI assistant. How can I help you improve your skills today?",
      sender: "ai",
    },
    {
      id: "2",
      text: "I can help you with:\n• Skill recommendations\n• Learning path suggestions\n• Practice strategies\n• Career advice",
      sender: "ai",
    },
  ]);

  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || !sessionId) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    try {
      const res = await fetch("http://127.0.0.1:5000/api/v1/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_message: userMessage.text,
          session_id: sessionId,
        }),
      });

      const data = await res.json();

      if (data.success) {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: data.response,
          sender: "ai",
        };

        setMessages((prev) => [...prev, aiMessage]);
      }
    } catch (err) {
      console.error("Chat error:", err);

      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        text: "Something went wrong. Please try again.",
        sender: "ai",
      };

      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="mb-6">
        <h2 className="mb-2">AI Assistant</h2>
        <p className="text-muted-foreground">
          Chat with your personal skill development coach
        </p>
      </div>

      <Card className="flex-1 flex flex-col min-h-0">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto mb-4 space-y-4 min-h-0">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[75%] px-4 py-3 rounded-xl transition-all duration-300 hover:shadow-md ${
                  message.sender === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                <p className="text-sm whitespace-pre-line">{message.text}</p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="flex gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about your skills..."
            className="flex-1 bg-input-background border border-border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-ring transition-all"
          />
          <Button onClick={handleSend} className="px-4">
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </Card>
    </div>
  );
}