"use client";

import React, { useState } from "react";
import { Product } from "@/types";
import { useApp } from "@/context/AppContext";
import { Heart, ShoppingBag, Layers, Layers3, Check, Star } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import confetti from "canvas-confetti";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { cart, wishlist, compareList, addToCart, toggleWishlist, addToCompare, removeFromCompare } = useApp();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareList.some((p) => p.id === product.id);
  const isCompareFull = compareList.length >= 3;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.inStock) return;
    
    addToCart(product, selectedSize, selectedColor);

    // Fire premium confetti effect
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    confetti({
      particleCount: 80,
      spread: 60,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: ["#dc2626", "#06b6d4", "#eab308"],
    });
  };

  const handleCompareToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCompared) {
      removeFromCompare(product.id);
    } else {
      if (isCompareFull) {
        alert("You can compare up to 3 products at a time.");
        return;
      }
      addToCompare(product);
    }
  };

  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-xl border bg-neutral-900/40 p-4 transition-all duration-300 backdrop-blur-md",
        product.inStock
          ? "border-neutral-800 hover:border-neutral-700 hover:shadow-[0_4px_20px_rgba(255,255,255,0.05)]"
          : "border-neutral-900 opacity-60"
      )}
    >
      {/* Wishlist Heart Toggle */}
      <button
        onClick={() => toggleWishlist(product.id)}
        className="absolute top-4 right-4 z-10 p-2 rounded-full border border-neutral-800/80 bg-neutral-950/80 text-neutral-400 hover:text-red-500 transition-colors"
      >
        <Heart className={cn("h-4.5 w-4.5 transition-transform group-active:scale-115", isWishlisted ? "fill-red-500 text-red-500" : "")} />
      </button>

      {/* Product Image Section */}
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-neutral-950/50 flex items-center justify-center p-4 mb-4">
        {/* Color hue adjustments to make replicated images distinct */}
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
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

        {!product.inStock && (
          <span className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg text-sm font-bold uppercase tracking-wider text-red-500">
            Out of Stock
          </span>
        )}

        <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-neutral-950/90 border border-neutral-800 text-[10px] font-semibold text-neutral-400">
          {product.category}
        </span>
      </div>

      {/* Info Content */}
      <div className="space-y-2 flex-grow">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">{product.brand}</span>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
            <span className="text-xs font-bold text-neutral-300">{product.rating}</span>
          </div>
        </div>

        <h3 className="text-white font-bold text-base tracking-wide">{product.name}</h3>
        <p className="text-neutral-400 text-xs leading-relaxed line-clamp-2">{product.description}</p>

        {/* Color Indicators */}
        <div className="flex gap-1.5 pt-2">
          {product.colors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={cn(
                "h-4 w-4 rounded-full border transition-all",
                selectedColor === color
                  ? "border-white scale-110"
                  : "border-transparent"
              )}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        {/* Sizes Chip Container */}
        <div className="pt-2">
          <span className="text-[10px] font-semibold text-neutral-500 block mb-1">Select Size:</span>
          <div className="flex flex-wrap gap-1">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={cn(
                  "px-2 py-1 text-[10px] font-mono font-bold rounded border transition-colors cursor-pointer",
                  selectedSize === size
                    ? "border-red-500 bg-red-950/20 text-red-500"
                    : "border-neutral-800 hover:border-neutral-700 text-neutral-400"
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 pt-4 border-t border-neutral-800 space-y-2">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-semibold text-neutral-500">Price:</span>
          <span className="text-lg font-mono font-black text-cyan-400">{formatCurrency(product.price)}</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {/* Add to Compare */}
          <button
            onClick={handleCompareToggle}
            className={cn(
              "flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded border transition-colors cursor-pointer",
              isCompared
                ? "border-cyan-500 bg-cyan-950/20 text-cyan-500"
                : "border-neutral-800 hover:border-neutral-700 text-neutral-400"
            )}
          >
            {isCompared ? <Check className="h-3.5 w-3.5" /> : <Layers className="h-3.5 w-3.5" />}
            {isCompared ? "Compared" : "Compare"}
          </button>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={cn(
              "flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold rounded text-white transition-all cursor-pointer",
              product.inStock
                ? "bg-red-600 hover:bg-red-700 hover:shadow-[0_0_10px_rgba(220,38,38,0.3)]"
                : "bg-neutral-800 text-neutral-500 cursor-not-allowed border border-neutral-900"
            )}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
