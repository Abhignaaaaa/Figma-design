"use client";

import React from "react";
import { Message } from "@/types";
import { Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProductCard } from "../products/ProductCard";

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isAi = message.sender === "ai";

  return (
    <div className={cn("flex gap-4 mb-6", isAi ? "justify-start" : "justify-end flex-row-reverse")}>
      {/* Avatar */}
      <div
        className={cn(
          "h-8 w-8 rounded-full flex items-center justify-center border shrink-0 text-white shadow-md",
          isAi
            ? "bg-red-950/45 border-red-900/60 text-red-400"
            : "bg-neutral-800 border-neutral-700 text-neutral-300"
        )}
      >
        {isAi ? <Bot className="h-4.5 w-4.5" /> : <User className="h-4.5 w-4.5" />}
      </div>

      {/* Message Content */}
      <div className="space-y-4 max-w-[85%] sm:max-w-[70%]">
        <div
          className={cn(
            "p-4 rounded-xl text-sm leading-relaxed border shadow-sm",
            isAi
              ? "bg-neutral-900/60 border-neutral-850 text-neutral-200 rounded-tl-none"
              : "bg-red-600 border-red-500 text-white rounded-tr-none"
          )}
        >
          <p className="whitespace-pre-wrap">{message.text}</p>
          <span
            className={cn(
              "text-[9px] font-mono block text-right mt-2",
              isAi ? "text-neutral-500" : "text-red-200"
            )}
          >
            {message.timestamp}
          </span>
        </div>

        {/* Suggested Product Cards Carousel */}
        {isAi && message.suggestedProducts && message.suggestedProducts.length > 0 && (
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block font-bold">
              Recommended Products
            </span>
            {/* Horizontal scroll container */}
            <div className="flex gap-4 overflow-x-auto pb-4 pt-1 snap-x scrollbar-thin scrollbar-thumb-neutral-800 scrollbar-track-transparent -mx-4 px-4 sm:mx-0 sm:px-0">
              {message.suggestedProducts.map((product) => (
                <div key={product.id} className="w-64 shrink-0 snap-start">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
