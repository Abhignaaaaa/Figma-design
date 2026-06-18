"use client";

import React, { useState, useRef, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { MessageBubble } from "./MessageBubble";
import { Send, ArrowDown, Trash2, Mic, Sparkles } from "lucide-react";

export const ChatInterface: React.FC = () => {
  const { messages, sendMessage, clearChat } = useApp();
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const samplePrompts = [
    "Show me running shoes with carbon plates",
    "Do you have high-durability tactical boots?",
    "Which sneakers are under $3,000?",
    "Show me the highest rated models",
  ];

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim()) return;
    sendMessage(inputValue);
    setInputValue("");
  };

  const handlePromptClick = (prompt: string) => {
    sendMessage(prompt);
  };

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-full border border-neutral-850 rounded-xl bg-neutral-900/10 backdrop-blur-md overflow-hidden relative">
      {/* Header controls */}
      <div className="flex items-center justify-between border-b border-neutral-900 px-4 py-3 bg-neutral-950/40">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="text-xs font-mono text-neutral-300 font-bold uppercase tracking-wider">
            Opura AI Engine Active
          </span>
        </div>
        <button
          onClick={clearChat}
          className="text-neutral-500 hover:text-red-500 p-1.5 rounded-full hover:bg-neutral-800/50 transition-colors"
          title="Clear Chat History"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Messages Pane */}
      <div className="flex-grow overflow-y-auto p-4 md:p-6 space-y-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompt Chips */}
      {messages.length === 1 && (
        <div className="px-6 pb-4 space-y-2">
          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest font-bold flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-red-500" /> Suggested Prompts
          </span>
          <div className="flex flex-wrap gap-2">
            {samplePrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handlePromptClick(prompt)}
                className="text-left px-3.5 py-2 text-xs font-semibold rounded-lg border border-neutral-850 bg-neutral-950/40 hover:border-red-500/50 hover:bg-red-950/10 text-neutral-300 transition-all cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat Input Area */}
      <div className="border-t border-neutral-900 p-4 bg-neutral-950/50">
        <form onSubmit={handleSend} className="flex gap-2">
          <div className="relative flex-grow">
            <input
              type="text"
              placeholder="Ask Opura AI for product specifications, comparison, or budget options..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-900 rounded-lg pl-4 pr-10 py-3 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 p-1"
            >
              <Mic className="h-4 w-4" />
            </button>
          </div>
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="p-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all disabled:bg-neutral-900 disabled:text-neutral-600 disabled:border-neutral-950 border border-transparent shadow-[0_0_10px_rgba(220,38,38,0.2)] cursor-pointer shrink-0"
          >
            <Send className="h-4.5 w-4.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
