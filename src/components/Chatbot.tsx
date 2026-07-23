import { useState, useRef, useEffect } from "react";
import { Send, Bot, User } from "lucide-react";
import { chatbotResponses, matchChatTopic } from "@/data/portfolio";

interface Message {
  id: number;
  role: "user" | "bot";
  text: string;
  timestamp: Date;
}

const quickButtons = [
  { label: "About", topic: "about" },
  { label: "Education", topic: "education" },
  { label: "Experience", topic: "experience" },
  { label: "Projects", topic: "projects" },
  { label: "Skills", topic: "skills" },
  { label: "Achievements", topic: "achievements" },
  { label: "Languages", topic: "languages" },
  { label: "Contact", topic: "contact" },
];

const greeting: Message = {
  id: 0,
  role: "bot",
  text: "Hi, I'm Raed's AI assistant. I can answer questions about his background, projects, skills, and experience. What would you like to know?",
  timestamp: new Date(),
};

function formatTime(date: Date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
          observer.disconnect();
        }
      },
      { threshold: 0.06 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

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
      const botMsg: Message = {
        id: Date.now() + 1,
        role: "bot",
        text: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 1200 + Math.random() * 400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <section
      id="chatbot"
      ref={sectionRef}
      className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      data-testid="chatbot-section"
    >
      {/* Header */}
      <div className="reveal mb-16">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-primary text-sm">06.</span>
          <div className="flex-1 h-px bg-border/60" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Ask About Me</h2>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Info panel */}
        <div className="lg:col-span-2 reveal reveal-delay-1">
          <div className="rounded-xl border border-border/60 bg-card p-6 h-full">
            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
              <Bot size={20} className="text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">AI Resume Assistant</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              This assistant is trained on Raed's resume and portfolio data. Ask anything about
              his background — it only answers from what's real.
            </p>

            <div className="mb-4">
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">Quick Topics</p>
              <div className="flex flex-wrap gap-2">
                {quickButtons.map((btn) => (
                  <button
                    key={btn.topic}
                    onClick={() => sendMessage(`Tell me about Raed's ${btn.label.toLowerCase()}`)}
                    disabled={isTyping}
                    className="px-3 py-1.5 text-xs border border-border/70 bg-muted/20 text-muted-foreground hover:border-primary/40 hover:text-primary hover:bg-primary/5 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    data-testid={`chatbot-quick-${btn.topic}`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs text-muted-foreground/60 italic">
              All answers are grounded strictly in Raed's actual background — no fabricated content.
            </p>
          </div>
        </div>

        {/* Chat window */}
        <div className="lg:col-span-3 reveal reveal-delay-2">
          <div className="rounded-xl border border-border/60 bg-card overflow-hidden flex flex-col" style={{ height: "520px" }}>
            {/* Chat header */}
            <div className="flex items-center gap-3 px-5 py-3.5 border-b border-border/40 bg-muted/20">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-foreground">Raed's Portfolio Bot</span>
              <span className="text-xs text-muted-foreground font-mono ml-auto">online</span>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-5 py-5 space-y-4"
              data-testid="chatbot-messages"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                  data-testid={`chat-message-${msg.id}`}
                >
                  {/* Avatar */}
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      msg.role === "bot"
                        ? "bg-primary/15 border border-primary/30 text-primary"
                        : "bg-muted border border-border text-muted-foreground"
                    }`}
                  >
                    {msg.role === "bot" ? <Bot size={14} /> : <User size={14} />}
                  </div>

                  <div className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"} max-w-[80%]`}>
                    <div
                      className={`px-4 py-3 rounded-xl text-sm leading-relaxed whitespace-pre-wrap ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground rounded-tr-sm"
                          : "bg-muted/50 border border-border/40 text-foreground rounded-tl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-xs text-muted-foreground/50 mt-1 font-mono">
                      {formatTime(msg.timestamp)}
                    </span>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex items-start gap-3" data-testid="chatbot-typing">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center">
                    <Bot size={14} className="text-primary" />
                  </div>
                  <div className="px-4 py-3 rounded-xl rounded-tl-sm bg-muted/50 border border-border/40">
                    <div className="flex items-center gap-1 h-4">
                      <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                      <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                      <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="px-5 py-4 border-t border-border/40">
              <form onSubmit={handleSubmit} className="flex gap-2" data-testid="chatbot-form">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Raed's background..."
                  disabled={isTyping}
                  className="flex-1 px-4 py-2.5 text-sm bg-muted/40 border border-border/60 rounded-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:bg-muted/60 transition-all disabled:opacity-60"
                  aria-label="Chat input"
                  data-testid="chatbot-input"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="p-2.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  aria-label="Send message"
                  data-testid="chatbot-send"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
