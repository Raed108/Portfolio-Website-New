import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, X, Minus } from "lucide-react";
import { chatbotResponses, matchChatTopic } from "@/data/portfolio";

interface Message {
  id: number;
  role: "user" | "bot";
  text: string;
  timestamp: Date;
}

interface FloatingChatbotProps {
  open: boolean;
  onClose: () => void;
}

const quickButtons = [
  { label: "About", topic: "about" },
  { label: "Experience", topic: "experience" },
  { label: "Projects", topic: "projects" },
  { label: "Skills", topic: "skills" },
  { label: "Contact", topic: "contact" },
];

const greeting: Message = {
  id: 0,
  role: "bot",
  text: "Hi! I'm Raed's AI assistant. Ask me anything about his background, projects, skills, or experience.",
  timestamp: new Date(),
};

function formatTime(date: Date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function FloatingChatbot({ open, onClose }: FloatingChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Focus input when opened
  useEffect(() => {
    if (open && !minimized) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open, minimized]);

  const sendMessage = (text: string) => {
    if (!text.trim() || isTyping) return;
    const userMsg: Message = {
      id: Date.now(),
      role: "user",
      text: text.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const topic = matchChatTopic(text);
    const response = chatbotResponses[topic] || chatbotResponses.default;

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: "bot", text: response, timestamp: new Date() },
      ]);
    }, 1200 + Math.random() * 400);
  };

  if (!open) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-[200] flex flex-col"
      style={{ width: "380px" }}
      data-testid="floating-chatbot"
    >
      <div
        className={`flex flex-col rounded-2xl border border-border/70 bg-card shadow-2xl overflow-hidden transition-all duration-300 ${
          minimized ? "h-14" : "h-[520px]"
        }`}
      >
        {/* Header */}
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border/40 bg-muted/30 flex-shrink-0">
          <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center">
            <Bot size={14} className="text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground leading-tight">AI Resume Assistant</p>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs text-muted-foreground font-mono">online</span>
            </div>
          </div>
          <button
            onClick={() => setMinimized((m) => !m)}
            className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-md transition-colors cursor-pointer"
            aria-label={minimized ? "Expand chat" : "Minimize chat"}
          >
            <Minus size={14} />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-md transition-colors cursor-pointer"
            aria-label="Close chat"
          >
            <X size={14} />
          </button>
        </div>

        {!minimized && (
          <>
            {/* Quick topics */}
            <div className="flex gap-1.5 px-4 py-2.5 border-b border-border/30 bg-muted/10 flex-shrink-0 overflow-x-auto scrollbar-none">
              {quickButtons.map((btn) => (
                <button
                  key={btn.topic}
                  onClick={() => sendMessage(`Tell me about Raed's ${btn.label.toLowerCase()}`)}
                  disabled={isTyping}
                  className="flex-shrink-0 px-2.5 py-1 text-xs border border-border/70 bg-muted/20 text-muted-foreground hover:border-primary/40 hover:text-primary hover:bg-primary/5 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs ${
                      msg.role === "bot"
                        ? "bg-primary/15 border border-primary/30 text-primary"
                        : "bg-muted border border-border text-muted-foreground"
                    }`}
                  >
                    {msg.role === "bot" ? <Bot size={13} /> : <User size={13} />}
                  </div>
                  <div className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"} max-w-[78%]`}>
                    <div
                      className={`px-3 py-2.5 rounded-xl text-xs leading-relaxed whitespace-pre-wrap ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground rounded-tr-sm"
                          : "bg-muted/50 border border-border/40 text-foreground rounded-tl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-muted-foreground/50 mt-0.5 font-mono">
                      {formatTime(msg.timestamp)}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start gap-2.5">
                  <div className="flex-shrink-0 w-7 h-7 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center">
                    <Bot size={13} className="text-primary" />
                  </div>
                  <div className="px-3 py-2.5 rounded-xl rounded-tl-sm bg-muted/50 border border-border/40">
                    <div className="flex items-center gap-1 h-3.5">
                      <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                      <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                      <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-border/40 flex-shrink-0">
              <form
                onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
                className="flex gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Raed's background..."
                  disabled={isTyping}
                  className="flex-1 px-3 py-2 text-xs bg-muted/40 border border-border/60 rounded-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:bg-muted/60 transition-all disabled:opacity-60"
                  aria-label="Chat input"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  aria-label="Send message"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
