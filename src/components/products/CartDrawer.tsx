"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import confetti from "canvas-confetti";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateCartQuantity } = useApp();

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleCheckout = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (cart.length === 0) return;
    
    // Confetti!
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
    });
    alert("Checkout completed successfully! Your order has been placed.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-md border-l border-neutral-850 bg-neutral-950 p-6 shadow-2xl flex flex-col h-full animate-slide-left">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-red-500" />
            <h2 className="text-lg font-bold text-white tracking-wide">Your Shopping Cart</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-neutral-850 p-1 text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart items list */}
        <div className="flex-grow overflow-y-auto py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-neutral-500">
              <ShoppingBag className="h-10 w-10 mb-3 text-neutral-700" />
              <p className="text-sm">Your cart is empty.</p>
              <button
                onClick={onClose}
                className="text-xs text-red-500 hover:underline mt-2 font-semibold"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 bg-neutral-900/40 border border-neutral-900 p-3 rounded-lg"
              >
                {/* Image thumb */}
                <div className="h-16 w-16 bg-neutral-950/40 rounded flex items-center justify-center p-1.5 shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="h-full object-contain"
                    style={{
                      filter:
                        item.product.id === "quantum-racer"
                          ? "hue-rotate(90deg) brightness(1.1)"
                          : item.product.id === "bot-runner"
                          ? "hue-rotate(180deg) brightness(0.9)"
                          : item.product.id === "nebula-glide"
                          ? "hue-rotate(240deg) saturate(0.8)"
                          : item.product.id === "titan-trekker"
                          ? "grayscale(100%) brightness(0.7)"
                          : item.product.id === "cyber-sprint"
                          ? "hue-rotate(320deg) brightness(1.2)"
                          : "none",
                    }}
                  />
                </div>

                {/* Details */}
                <div className="flex-grow space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-white text-xs font-bold font-sans line-clamp-1">{item.product.name}</h4>
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                      className="text-neutral-500 hover:text-red-500 shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="flex gap-2 text-[10px] text-neutral-500 font-mono">
                    <span>Size: {item.selectedSize}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      Color:{" "}
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-full border border-neutral-800"
                        style={{ backgroundColor: item.selectedColor }}
                      />
                    </span>
                  </div>
                  
                  {/* Quantity Actions */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2 bg-neutral-950 border border-neutral-900 rounded p-0.5">
                      <button
                        onClick={() =>
                          updateCartQuantity(
                            item.product.id,
                            item.selectedSize,
                            item.selectedColor,
                            item.quantity - 1
                          )
                        }
                        className="p-1 hover:text-white text-neutral-500 rounded"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-xs text-white font-mono font-bold px-1.5">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateCartQuantity(
                            item.product.id,
                            item.selectedSize,
                            item.selectedColor,
                            item.quantity + 1
                          )
                        }
                        className="p-1 hover:text-white text-neutral-500 rounded"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="text-xs font-mono font-black text-cyan-400">
                      {formatCurrency(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer actions */}
        {cart.length > 0 && (
          <div className="border-t border-neutral-900 pt-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-neutral-400">Subtotal:</span>
              <span className="text-xl font-mono font-black text-cyan-400">{formatCurrency(subtotal)}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full flex items-center justify-center gap-2 py-3 rounded bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-[0_0_15px_rgba(220,38,38,0.3)] transition-all cursor-pointer"
            >
              Secure Checkout
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
