export interface ProductSpecs {
  weight: string;
  material: string;
  batteryLife?: string;
  motors?: string;
  connectivity?: string;
  cushioning: string;
  durability: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  category: string;
  sizes: number[];
  colors: string[];
  inStock: boolean;
  features: string[];
  specs: ProductSpecs;
}

export interface CartItem {
  product: Product;
  selectedSize: number;
  selectedColor: string;
  quantity: number;
}

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  suggestedProducts?: Product[];
}

export interface LeaderboardEntry {
  rank: number;
  teamName: string;
  robotName: string;
  score: number;
  winRate: string;
  category: string;
}

export interface AppContextType {
  cart: CartItem[];
  wishlist: string[]; // Product IDs
  compareList: Product[]; // Up to 3 products
  messages: Message[];
  searchQuery: string;
  addToCart: (product: Product, size: number, color: string) => void;
  removeFromCart: (productId: string, size: number, color: string) => void;
  updateCartQuantity: (productId: string, size: number, color: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  addToCompare: (product: Product) => void;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  sendMessage: (text: string) => void;
  setSearchQuery: (query: string) => void;
  clearChat: () => void;
}
