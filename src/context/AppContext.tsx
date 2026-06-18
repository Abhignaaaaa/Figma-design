"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, CartItem, Message, AppContextType } from "@/types";
import rawProducts from "@/data/products.json";

const productsList = rawProducts as Product[];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Hello! I am Opura AI, your personal shopping assistant. I can help you find the perfect high-performance footwear tailored for your needs. What style or specs are you looking for today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedProducts: productsList.slice(0, 3),
    },
  ]);

  // Load cart and wishlist from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("opura_cart");
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem("opura_wishlist");
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch (e) {
      console.error("Error loading cart/wishlist from localStorage:", e);
    }
  }, []);

  const addToCart = (product: Product, size: number, color: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor === color
      );

      let newCart;
      if (existingIndex > -1) {
        newCart = [...prev];
        newCart[existingIndex].quantity += 1;
      } else {
        newCart = [...prev, { product, selectedSize: size, selectedColor: color, quantity: 1 }];
      }

      localStorage.setItem("opura_cart", JSON.stringify(newCart));
      return newCart;
    });
  };

  const removeFromCart = (productId: string, size: number, color: string) => {
    setCart((prev) => {
      const newCart = prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor === color
          )
      );
      localStorage.setItem("opura_cart", JSON.stringify(newCart));
      return newCart;
    });
  };

  const updateCartQuantity = (productId: string, size: number, color: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart((prev) => {
      const newCart = prev.map((item) => {
        if (
          item.product.id === productId &&
          item.selectedSize === size &&
          item.selectedColor === color
        ) {
          return { ...item, quantity };
        }
        return item;
      });
      localStorage.setItem("opura_cart", JSON.stringify(newCart));
      return newCart;
    });
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const newWishlist = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      localStorage.setItem("opura_wishlist", JSON.stringify(newWishlist));
      return newWishlist;
    });
  };

  const addToCompare = (product: Product) => {
    setCompareList((prev) => {
      if (prev.some((p) => p.id === product.id)) return prev; // Already added
      if (prev.length >= 3) {
        // Can only compare up to 3
        return prev;
      }
      return [...prev, product];
    });
  };

  const removeFromCompare = (productId: string) => {
    setCompareList((prev) => prev.filter((p) => p.id !== productId));
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome",
        sender: "ai",
        text: "Hello! I am Opura AI, your personal shopping assistant. I can help you find the perfect high-performance footwear tailored for your needs. What style or specs are you looking for today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedProducts: productsList.slice(0, 3),
      },
    ]);
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Math.random().toString(36).substring(7),
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Heuristic search for matching products based on text
    const textLower = text.toLowerCase();
    let matches: Product[] = [];
    let responseText = "";

    if (textLower.includes("run") || textLower.includes("sprint") || textLower.includes("speed")) {
      matches = productsList.filter(
        (p) => p.id === "quantum-racer" || p.id === "cyber-sprint" || p.id === "air-spain"
      );
      responseText = "I've pulled up our best performance running shoes! These designs are built for speed and maximum cushioning to protect your stride. The Cyber Sprint Prime is our lightest model, weighing only 190g.";
    } else if (textLower.includes("carbon") || textLower.includes("plate") || textLower.includes("propel")) {
      matches = productsList.filter((p) => p.id === "air-spain" || p.id === "cyber-sprint");
      responseText = "If you're seeking propulsive carbon fiber plates, I highly recommend the Air Spain Carbon and the Cyber Sprint Prime. They are engineered to maximize return on energy for explosive acceleration.";
    } else if (textLower.includes("outdoor") || textLower.includes("hike") || textLower.includes("rugged") || textLower.includes("grip") || textLower.includes("tactical")) {
      matches = productsList.filter((p) => p.id === "titan-trekker" || p.id === "bot-runner");
      responseText = "For heavy-duty outdoor tracks or rugged terrain, the Titanium Trekker features steel-toe protection and a deep lugged Vibram sole. The Bot Runner Pro also offers extreme durability with its synthetic Kevlar weave.";
    } else if (textLower.includes("casual") || textLower.includes("light") || textLower.includes("lifestyle")) {
      matches = productsList.filter((p) => p.id === "nebula-glide" || p.id === "bot-runner");
      responseText = "For everyday lifestyle wear, the Nebula Glide Fit offers a zero-gravity nitrogen-infused cushion and a comfortable slip-on sock collar. It is exceptionally lightweight and breathable.";
    } else if (textLower.includes("cheap") || textLower.includes("price") || textLower.includes("budget") || textLower.includes("under")) {
      matches = productsList.filter((p) => p.price <= 3000);
      responseText = "Here are our most budget-friendly models under $3,000, including the Nebula Glide Fit ($2,100) and the Bot Runner Pro ($2,900). They deliver great performance without compromising on essential durability.";
    } else if (textLower.includes("best") || textLower.includes("top") || textLower.includes("highly rated")) {
      matches = productsList.filter((p) => p.rating >= 4.8);
      responseText = "These are our highest-rated models based on user reviews: the Cyber Sprint Prime (5.0 stars) and the Air Spain Carbon (4.9 stars). Customers praise their premium lockdown fit and lightweight frames.";
    } else {
      // Default: show a variety of products
      matches = productsList.filter((p) => p.id === "air-spain" || p.id === "quantum-racer" || p.id === "bot-runner");
      responseText = "I've highlighted a few of our flagship models below. Let me know if you prefer running, outdoor trail, or lifestyle sneakers, and I can narrow down the selection!";
    }

    // Simulate typing delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: Math.random().toString(36).substring(7),
        sender: "ai",
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        suggestedProducts: matches.length > 0 ? matches : undefined,
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 800);
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        compareList,
        messages,
        searchQuery,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        toggleWishlist,
        addToCompare,
        removeFromCompare,
        clearCompare,
        sendMessage,
        setSearchQuery,
        clearChat,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
