"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatInterface } from "@/components/chat/ChatInterface";
import { ProductGrid } from "@/components/products/ProductGrid";
import { CartDrawer } from "@/components/products/CartDrawer";
import { WishlistDrawer } from "@/components/products/WishlistDrawer";
import { CompareDrawer } from "@/components/products/CompareDrawer";
import { MessageSquare, LayoutGrid, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AssistantPage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<"catalog" | "chat">("chat");

  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 text-white select-none">
      {/* Navigation */}
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCompare={() => {}}
      />

      {/* Mobile view switch tabs (only visible on mobile) */}
      <div className="flex md:hidden border-b border-neutral-900 bg-neutral-950/60 sticky top-16 z-25 backdrop-blur-md">
        <button
          onClick={() => setMobileTab("chat")}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider transition-colors",
            mobileTab === "chat"
              ? "text-red-500 border-b-2 border-red-500 bg-red-950/5"
              : "text-neutral-500 hover:text-neutral-300"
          )}
        >
          <MessageSquare className="h-4 w-4" />
          AI Assistant
        </button>
        <button
          onClick={() => setMobileTab("catalog")}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider transition-colors",
            mobileTab === "catalog"
              ? "text-red-500 border-b-2 border-red-500 bg-red-950/5"
              : "text-neutral-500 hover:text-neutral-300"
          )}
        >
          <LayoutGrid className="h-4 w-4" />
          Browse Catalog
        </button>
      </div>

      {/* Main Workspace Layout */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
        {/* Banner header */}
        <div className="bg-neutral-900/30 border border-neutral-900 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 backdrop-blur-md">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" /> Powered by Opura AI
            </div>
            <h1 className="text-2xl font-black text-white mt-1">Smart Shopping Workspace</h1>
            <p className="text-neutral-500 text-xs mt-0.5">
              Consult the AI assistant on the side, search our catalog, and compare specs to pick your perfect shoe.
            </p>
          </div>
        </div>

        {/* Workspace Split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch flex-grow min-h-[60vh] pb-16">
          {/* Catalog grid (Left 7-columns on desktop) */}
          <div
            className={cn(
              "md:col-span-7 flex flex-col",
              mobileTab === "catalog" ? "flex" : "hidden md:flex"
            )}
          >
            <div className="bg-neutral-900/10 border border-neutral-900 rounded-xl p-5 backdrop-blur-md flex-grow">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <LayoutGrid className="h-4.5 w-4.5 text-red-500" /> Product Catalog
              </h2>
              <ProductGrid />
            </div>
          </div>

          {/* AI Chat panel (Right 5-columns on desktop) */}
          <div
            className={cn(
              "md:col-span-5 flex flex-col h-[75vh] md:sticky md:top-24",
              mobileTab === "chat" ? "flex" : "hidden md:flex"
            )}
          >
            <ChatInterface />
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Drawers */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistDrawer isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
      <CompareDrawer />
    </div>
  );
}
