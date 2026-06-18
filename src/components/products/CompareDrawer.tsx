"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { X, Layers, Trash2, ArrowRight } from "lucide-react";
import { CompareTable } from "./CompareTable";

export const CompareDrawer: React.FC = () => {
  const { compareList, removeFromCompare, clearCompare } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (compareList.length === 0) return null;

  return (
    <>
      {/* Floating Compare Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-neutral-800 bg-neutral-950/90 py-4 px-6 shadow-[0_-8px_30px_rgb(0,0,0,0.5)] backdrop-blur-md transition-all duration-300 animate-slide-up">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-cyan-600/15 text-cyan-400 border border-cyan-900/30">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Comparison Bar</h4>
              <p className="text-neutral-500 text-xs font-mono">
                {compareList.length} of 3 products selected
              </p>
            </div>
          </div>

          {/* Item Thumbnails */}
          <div className="flex items-center gap-3">
            {compareList.map((product) => (
              <div
                key={product.id}
                className="relative flex items-center gap-2 bg-neutral-900 border border-neutral-800 rounded px-2.5 py-1.5"
              >
                <div className="h-8 w-8 bg-neutral-950/40 rounded flex items-center justify-center p-0.5">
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
                <span className="text-white text-xs font-bold font-sans">{product.name}</span>
                <button
                  onClick={() => removeFromCompare(product.id)}
                  className="text-neutral-500 hover:text-red-500 p-0.5"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={clearCompare}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1.5 px-5 py-2 text-xs font-bold rounded bg-cyan-600 hover:bg-cyan-700 text-white shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
            >
              Compare Now
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Comparison Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-5xl rounded-xl border border-neutral-850 bg-neutral-950 p-6 shadow-2xl flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-neutral-900 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-cyan-400" />
                <h2 className="text-xl font-bold text-white tracking-wide">Detailed Product Comparison</h2>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-full border border-neutral-850 p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content - Comparison Table */}
            <div className="overflow-y-auto flex-grow pr-1">
              <CompareTable products={compareList} />
            </div>

            {/* Modal Footer */}
            <div className="border-t border-neutral-900 pt-4 mt-6 flex justify-end">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2 text-xs font-bold rounded border border-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors cursor-pointer"
              >
                Close Comparison
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
