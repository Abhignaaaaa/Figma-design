"use client";

import React from "react";
import { Product } from "@/types";
import { useApp } from "@/context/AppContext";
import { Trash2, ShoppingBag } from "lucide-react";
import { formatCurrency, cn } from "@/lib/utils";

interface CompareTableProps {
  products: Product[];
}

export const CompareTable: React.FC<CompareTableProps> = ({ products }) => {
  const { removeFromCompare, addToCart } = useApp();

  if (products.length === 0) {
    return (
      <div className="text-center py-12 border border-dashed border-neutral-800 rounded-lg bg-neutral-900/10">
        <p className="text-neutral-500 text-sm">Add up to 3 products to compare details.</p>
      </div>
    );
  }

  const specRows = [
    { label: "Price", getValue: (p: Product) => formatCurrency(p.price), highlight: true },
    { label: "Rating", getValue: (p: Product) => `${p.rating} / 5.0 (${p.reviewsCount} reviews)` },
    { label: "Category", getValue: (p: Product) => p.category },
    { label: "Weight", getValue: (p: Product) => p.specs.weight },
    { label: "Material", getValue: (p: Product) => p.specs.material },
    { label: "Cushioning", getValue: (p: Product) => p.specs.cushioning },
    { label: "Durability", getValue: (p: Product) => p.specs.durability },
    { label: "Battery Life", getValue: (p: Product) => p.specs.batteryLife || "N/A" },
    { label: "Connectivity", getValue: (p: Product) => p.specs.connectivity || "N/A" },
  ];

  return (
    <div className="overflow-x-auto border border-neutral-800 rounded-lg bg-neutral-900/10 backdrop-blur-md">
      <table className="w-full text-left text-sm border-collapse text-neutral-300">
        <thead>
          <tr className="border-b border-neutral-800 bg-neutral-950/40">
            {/* Header labels column */}
            <th className="p-4 font-bold text-xs uppercase tracking-wider text-neutral-500 font-mono w-48">Spec/Feature</th>
            {/* Product columns */}
            {products.map((product) => (
              <th key={product.id} className="p-4 border-l border-neutral-800 min-w-64">
                <div className="flex flex-col space-y-2 relative">
                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCompare(product.id)}
                    className="absolute -top-1 -right-1 text-neutral-500 hover:text-red-500 p-1.5 rounded-full hover:bg-neutral-800/50 transition-colors"
                    title="Remove from comparison"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  <div className="h-24 w-full bg-neutral-950/40 rounded flex items-center justify-center p-2">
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

                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">
                    {product.brand}
                  </span>
                  <h4 className="text-white font-bold text-sm leading-tight">{product.name}</h4>
                  
                  <button
                    onClick={() => addToCart(product, product.sizes[0], product.colors[0])}
                    disabled={!product.inStock}
                    className={cn(
                      "w-full flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded text-white transition-all cursor-pointer mt-2",
                      product.inStock
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-neutral-800 text-neutral-500 cursor-not-allowed"
                    )}
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Quick Buy
                  </button>
                </div>
              </th>
            ))}
            {/* Blank columns if fewer than 3 products compared */}
            {Array.from({ length: Math.max(0, 3 - products.length) }).map((_, idx) => (
              <th key={`empty-${idx}`} className="p-4 border-l border-neutral-800 text-center text-neutral-600 min-w-64">
                <div className="h-44 flex items-center justify-center text-xs border border-dashed border-neutral-800 rounded">
                  Slot Available
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-850">
          {specRows.map((row, idx) => (
            <tr key={idx} className="hover:bg-neutral-900/10">
              <td className="p-4 font-semibold text-xs text-neutral-400 uppercase tracking-wider font-mono">{row.label}</td>
              {products.map((product) => (
                <td
                  key={product.id}
                  className={cn(
                    "p-4 border-l border-neutral-800 text-sm",
                    row.highlight ? "font-mono font-black text-cyan-400" : ""
                  )}
                >
                  {row.getValue(product)}
                </td>
              ))}
              {/* Blank cells if fewer than 3 products compared */}
              {Array.from({ length: Math.max(0, 3 - products.length) }).map((_, i) => (
                <td key={`empty-cell-${i}`} className="p-4 border-l border-neutral-800 text-neutral-600 text-xs font-mono text-center">
                  -
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
