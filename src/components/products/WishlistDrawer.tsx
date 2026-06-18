"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import rawProducts from "@/data/products.json";
import { Product } from "@/types";
import { X, Trash2, Heart, ShoppingBag } from "lucide-react";
import { formatCurrency, cn } from "@/lib/utils";

const productsList = rawProducts as Product[];

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({ isOpen, onClose }) => {
  const { wishlist, toggleWishlist, addToCart } = useApp();

  if (!isOpen) return null;

  const wishlistedProducts = productsList.filter((product) => wishlist.includes(product.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-md border-l border-neutral-850 bg-neutral-950 p-6 shadow-2xl flex flex-col h-full animate-slide-left">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500 fill-red-500" />
            <h2 className="text-lg font-bold text-white tracking-wide">Your Wishlist</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-neutral-850 p-1 text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Wishlist items list */}
        <div className="flex-grow overflow-y-auto py-4 space-y-4">
          {wishlistedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-neutral-500">
              <Heart className="h-10 w-10 mb-3 text-neutral-700" />
              <p className="text-sm">Your wishlist is empty.</p>
              <button
                onClick={onClose}
                className="text-xs text-red-500 hover:underline mt-2 font-semibold"
              >
                Explore Products
              </button>
            </div>
          ) : (
            wishlistedProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-4 bg-neutral-900/40 border border-neutral-900 p-3 rounded-lg"
              >
                {/* Image thumb */}
                <div className="h-16 w-16 bg-neutral-950/40 rounded flex items-center justify-center p-1.5 shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full object-contain"
                    style={{
                      filter:
                        product.id === "quantum-racer"
                          ? "hue-rotate(90deg) brightness(1.1)"
                          : product.id === "bot-runner"
                          ? "hue-rotate(180deg) brightness(0.9)"
                          : product.id === "nebula-glide"
                          ? "hue-rotate(240deg) saturate(0.8)"
                          : product.id === "titan-trekker"
                          ? "grayscale(100%) brightness(0.7)"
                          : product.id === "cyber-sprint"
                          ? "hue-rotate(320deg) brightness(1.2)"
                          : "none",
                    }}
                  />
                </div>

                {/* Details */}
                <div className="flex-grow space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-white text-xs font-bold font-sans line-clamp-1">{product.name}</h4>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="text-neutral-500 hover:text-red-500 shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">
                    {product.brand}
                  </span>
                  
                  {/* Actions */}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs font-mono font-black text-cyan-400">
                      {formatCurrency(product.price)}
                    </span>
                    <button
                      onClick={() => addToCart(product, product.sizes[0], product.colors[0])}
                      disabled={!product.inStock}
                      className={cn(
                        "flex items-center justify-center gap-1.5 px-3 py-1 text-[10px] font-bold rounded text-white transition-all cursor-pointer",
                        product.inStock
                          ? "bg-red-600 hover:bg-red-700"
                          : "bg-neutral-800 text-neutral-500 cursor-not-allowed"
                      )}
                    >
                      <ShoppingBag className="h-3 w-3" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
