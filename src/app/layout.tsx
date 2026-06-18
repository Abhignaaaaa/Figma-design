import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BotLeague - India's Ultimate Robotics Arena | Opura AI Assistant",
  description: "Welcome to BotLeague, India's premier robotics combat tournament and smart engineering marketplace. Benchmark your skills, view live standings, or consult our AI Shopping Assistant for smart tech footwear.",
  keywords: ["Robotics Arena", "BotLeague", "Combat Robots", "Opura AI", "AI Shopping Assistant", "Smart Footwear", "Leaderboard"],
  authors: [{ name: "BotLeague Team" }],
  openGraph: {
    title: "BotLeague Arena & AI Shopping Workspace",
    description: "Benchmark your skills, explore divisions, and shop smart with Opura AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
  }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      style={{ scrollBehavior: 'smooth' }}
    >
      <body className="min-h-full flex flex-col bg-neutral-950 text-white selection:bg-red-500 selection:text-white">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
