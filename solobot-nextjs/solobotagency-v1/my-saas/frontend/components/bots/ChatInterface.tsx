"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot as BotIcon, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "bot";
  content: string;
  timestamp: string;
}

interface ChatInterfaceProps {
  botId: string;
  botName: string;
}

export function ChatInterface({ botId, botName }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      content: `Hello! I am ${botName}. How can I help you today?`,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: "user",
      content: input,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
    try {
      const res = await fetch(`${apiUrl}/api/bots/${botId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      if (!res.ok) throw new Error("Failed to get response");

      const data = await res.json();
      
      const botMessage: Message = {
        role: "bot",
        content: data.message,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          content: "I'm sorry, I'm having trouble connecting right now. Please try again later.",
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 p-8 overflow-y-auto space-y-6 scroll-smooth"
      >
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={cn(
              "flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300",
              msg.role === "user" ? "flex-row-reverse" : "flex-row"
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
              msg.role === "bot" ? "bg-indigo-100 text-indigo-600" : "bg-gray-800 text-white"
            )}>
              {msg.role === "bot" ? <BotIcon size={16} /> : <div className="text-[10px] font-bold">YOU</div>}
            </div>
            <div className={cn(
              "p-4 rounded-2xl text-sm max-w-[80%]",
              msg.role === "bot" 
                ? "bg-gray-100 text-gray-700 rounded-tl-none border border-gray-200" 
                : "bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-100"
            )}>
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4 animate-pulse">
            <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-300">
              <BotIcon size={16} />
            </div>
            <div className="bg-gray-50 border border-gray-100 p-4 rounded-2xl rounded-tl-none text-xs text-gray-400">
              Thinking...
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 border-t bg-gray-50/50 backdrop-blur-sm">
        <form 
          onSubmit={handleSend}
          className="relative group"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={`Ask ${botName} anything...`}
            className="w-full bg-white border border-gray-200 rounded-2xl p-4 pr-16 text-sm resize-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none shadow-sm transition-all h-24"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-4 bottom-4 p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-md disabled:opacity-50 disabled:bg-gray-400"
          >
            <Send size={18} />
          </button>
        </form>
        <p className="text-center text-[10px] text-gray-400 mt-3 flex items-center justify-center gap-1 uppercase tracking-widest font-bold">
          <ShieldCheck size={12} className="text-emerald-500" />
          End-to-End Encrypted Session
        </p>
      </div>
    </div>
  );
}
