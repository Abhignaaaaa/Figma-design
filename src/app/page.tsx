"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/landing/Hero";
import { Stats } from "@/components/landing/Stats";
import { Features } from "@/components/landing/Features";
import { Categories } from "@/components/landing/Categories";
import { Disciplines } from "@/components/landing/Disciplines";
import { Leaderboard } from "@/components/landing/Leaderboard";
import { Ecosystem } from "@/components/landing/Ecosystem";
import { Sponsors } from "@/components/landing/Sponsors";
import { CartDrawer } from "@/components/products/CartDrawer";
import { WishlistDrawer } from "@/components/products/WishlistDrawer";
import { CompareDrawer } from "@/components/products/CompareDrawer";

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 text-white scroll-smooth selection:bg-red-500 selection:text-white">
      {/* Navigation */}
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCompare={() => {}} // Not rendering compare modal directly here, handled by floating CompareDrawer
      />

      {/* Main content sections */}
      <main className="flex-grow">
        <Hero />
        <Stats />
        <Features />
        <Categories />
        <Disciplines />
        <Leaderboard />
        <Ecosystem />
        <Sponsors />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Shopper Drawers */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistDrawer isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
      <CompareDrawer />
    </div>
  );
}
