# BotLeague & Opura AI Workspace

A premium, production-ready Full Stack web application built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS**. 

This application replicates a high-impact, pixel-perfect design across two distinct, fully responsive page systems:
1. **AI Shopping Assistant (Opura AI)**: An intelligent sneaker and hardware shopping workspace containing conversational AI recommendation systems, product comparison matrix, and Cart / Wishlist workflows.
2. **BotLeague Landing Page**: A dark-themed cyberpunk portal for India's premier robotics combat tournament containing Leaderboards, categories, signup registrations, and sponsors.

---

## Technical Stack & Libraries

- **Framework**: Next.js 15 (App Router, React 19)
- **Styling**: Tailwind CSS v4 (with `@theme` custom transitions/animations)
- **Icons**: Lucide React Icons
- **Visuals & Effects**: `canvas-confetti` (interactive action rewards)
- **State Management**: React Context API (`src/context/AppContext.tsx`)
- **Data Persistence**: `localStorage` (client caching for cart & wishlist items)
- **TypeScript**: Statically-typed modules and JSON casting

---

## Features

### PAGE 1: AI Shopping Assistant (`/assistant`)
- **Dual Splits Workspace**: Designed for high-fidelity multitasking. Desktop shows the product grid side-by-side with the AI assistant, whereas mobile uses tabbed panels.
- **Opura AI Chat Engine**: Features simulated typing animations and heuristic message parsing. Recommends horizontal product cards directly inside bubbles.
- **Product Card catalog**: Toggles sizing, color specifications, wishlist state, and cart actions. Adding to cart triggers confetti sprays.
- **Comparison Drawer & Table**: Add up to 3 shoes for comparative inspection. Displays details like weight, carbon features, battery metrics, connectivity, cushioning, and price.
- **Sliding Drawers**: Cart & Wishlist panels supporting incremental updates, checkout routines, and removals.

### PAGE 2: Landing Page (`/`)
- **BotLeague Hero**: Sleek dark space styling, cyberpunk neon highlights, status calibration graphics, and active registers.
- **Stats Counter**: Ambient grid showing team participation, duels fought, and cash prize pools.
- **Divisions & Disciplines**: Highlights categories (e.g., Play Makers, Future Engineers) and disciplines (e.g., Robo War, Line Follower).
- **Elo Leaderboard Table**: Features tabbed category filters for real-time team ranking lists.
- **Ecosystem Forms**: Signup cards for organizers, volunteer crew, and Discord communities with validation logic.

---

## Directory Structure

```text
src/
  app/
    layout.tsx          # App entry wrapper, global context, and SEO metadata
    page.tsx            # Landing Page
    assistant/
      page.tsx          # AI Shopping Assistant Page
  components/
    Navbar.tsx          # Global navigation with interactive counters
    Footer.tsx          # Shared Footer with quick links and form inputs
    chat/
      ChatInterface.tsx # Auto-scrolling chat box & suggestion prompt chips
      MessageBubble.tsx # Conversational bubbles and product carousels
    landing/
      Hero.tsx, Stats.tsx, Features.tsx, Categories.tsx, etc.
    products/
      ProductCard.tsx   # Shoe listing with size/color filters
      CompareDrawer.tsx # Floating bottom compare drawer
      CompareTable.tsx  # Product feature matrix
      CartDrawer.tsx    # Slide-out shopping cart drawer
      WishlistDrawer.tsx# Slide-out saved items drawer
  context/
    AppContext.tsx      # Core state provider (cart, compare, messages)
  data/
    products.json       # Mock JSON product catalog database
  hooks/
    useLocalStorage.ts  # Client storage persistence hooks
  lib/
    utils.ts            # Stylistic tailwind merging & formatters
  types/
    index.ts            # Strong TypeScript interfaces
```

---

## Local Development & Server Startup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the local development server**:
   ```bash
   npm run dev
   ```

3. **Open the application in your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

4. **Verify production builds**:
   ```bash
   npm run build
   ```

---

## Vercel Deployment

This project is configured out-of-the-box for seamless Vercel deployment:
- No external databases are required (uses internal React state and `localStorage`).
- Statically generated pages ensure fast load times and clean SEO previews.
- Fully compatible with Vercel's standard Next.js building pipelines.
