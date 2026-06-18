"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { ShoppingCart, Heart, Layers, MessageSquare, Home, Menu, X, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onOpenCart?: () => void;
  onOpenWishlist?: () => void;
  onOpenCompare?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCart, onOpenWishlist, onOpenCompare }) => {
  const pathname = usePathname();
  const { cart, wishlist, compareList } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;
  const compareCount = compareList.length;

  const navItems = [
    { name: "Home Arena", href: "/", icon: Home },
    { name: "Opura AI Assistant", href: "/assistant", icon: MessageSquare },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <Bot className="h-6 w-6 text-red-500 transition-transform group-hover:scale-110 group-hover:rotate-6" />
              <span className="font-sans text-xl font-black tracking-wider text-white">
                BOT<span className="text-red-500">LEAGUE</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 text-sm font-semibold transition-colors duration-200 py-1.5 px-3 rounded-md",
                    isActive
                      ? "text-red-500 bg-red-950/20 border border-red-900/50"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-800/40"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* User actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Compare Button */}
            <button
              onClick={onOpenCompare}
              className="relative p-2 text-neutral-400 hover:text-white transition-colors rounded-full hover:bg-neutral-800"
              title="Compare Products"
            >
              <Layers className="h-5 w-5" />
              {compareCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-500 text-[10px] font-bold text-black animate-pulse">
                  {compareCount}
                </span>
              )}
            </button>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2 text-neutral-400 hover:text-red-500 transition-colors rounded-full hover:bg-neutral-800"
              title="Wishlist"
            >
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-neutral-400 hover:text-white transition-colors rounded-full hover:bg-neutral-800"
              title="Shopping Cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-yellow-500 text-[10px] font-bold text-black">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenCompare}
              className="relative p-1.5 text-neutral-400 hover:text-white transition-colors"
            >
              <Layers className="h-5 w-5" />
              {compareCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-cyan-500 text-[9px] font-bold text-black">
                  {compareCount}
                </span>
              )}
            </button>
            <button
              onClick={onOpenWishlist}
              className="relative p-1.5 text-neutral-400 hover:text-red-500 transition-colors"
            >
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              onClick={onOpenCart}
              className="relative p-1.5 text-neutral-400 hover:text-white transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-yellow-500 text-[9px] font-bold text-black">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-md p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-800 bg-neutral-950 px-2 pt-2 pb-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-base font-medium transition-colors",
                  isActive
                    ? "bg-red-950/30 text-red-500 border-l-2 border-red-500"
                    : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
                )}
              >
                <Icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
};
