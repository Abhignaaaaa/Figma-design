"use client";

import React, { useState } from "react";
import { ProductCard } from "./ProductCard";
import { useApp } from "@/context/AppContext";
import rawProducts from "@/data/products.json";
import { Search, SlidersHorizontal, AlertCircle } from "lucide-react";
import { Product } from "@/types";

const productsList = rawProducts as Product[];

export const ProductGrid: React.FC = () => {
  const { searchQuery, setSearchQuery } = useApp();
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Smart Sneaker", "Performance Running", "Street Cyber", "Lifestyle Glassmorphism", "Outdoor Adventure"];

  const filteredProducts = productsList.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = activeCategory === "All" || product.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Search & Categories Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-b border-neutral-900 pb-6">
        {/* Category filter tabs */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 text-xs font-semibold rounded border transition-all cursor-pointer ${
                activeCategory === cat
                  ? "border-red-500 bg-red-950/20 text-red-500"
                  : "border-neutral-900 bg-neutral-950/20 text-neutral-400 hover:text-white hover:border-neutral-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-neutral-500" />
          <input
            type="text"
            placeholder="Search catalog..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-900 rounded pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
          />
        </div>
      </div>

      {/* Grid Display */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-16 border border-dashed border-neutral-900 rounded-xl bg-neutral-900/10">
          <AlertCircle className="h-10 w-10 text-neutral-600 mb-4" />
          <h3 className="text-white font-bold text-base">No Products Found</h3>
          <p className="text-neutral-500 text-sm mt-1 max-w-xs">
            Try adjusting your search criteria or changing your category filter.
          </p>
        </div>
      )}
    </div>
  );
};
