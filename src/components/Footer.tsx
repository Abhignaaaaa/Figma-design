import React from "react";
import Link from "next/link";
import { Bot, Globe, Code, Video, ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-neutral-900 bg-neutral-950 py-12 text-neutral-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Bot className="h-6 w-6 text-red-500" />
              <span className="font-sans text-xl font-black tracking-wider text-white">
                BOT<span className="text-red-500">LEAGUE</span>
              </span>
            </Link>
            <p className="text-sm text-neutral-500">
              India's premier robotics combat arena and development ecosystem. Unlocking future roboticists, builders, and designers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
                  Home Arena <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link href="/assistant" className="hover:text-white transition-colors flex items-center gap-1">
                  AI Assistant <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <a href="#leaderboard" className="hover:text-white transition-colors flex items-center gap-1">
                  Leaderboard <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a href="#ecosystem" className="hover:text-white transition-colors flex items-center gap-1">
                  Join Ecosystem <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Disciplines */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Disciplines</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-white transition-colors cursor-pointer">Robo Race</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Line Follower</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">RC Racing</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Robo Hockey</span></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Subscribe</h3>
            <p className="text-sm text-neutral-500 mb-4">
              Get the latest arena announcements, rulebook updates, and registration deadlines.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-1.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                required
              />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white font-medium text-sm px-3 py-1.5 rounded transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Area */}
        <div className="pt-8 border-t border-neutral-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-600">
            &copy; {new Date().getFullYear()} BotLeague Robotics Arena. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-neutral-900 border border-neutral-800 hover:border-red-500 rounded text-neutral-400 hover:text-white transition-all">
              <Globe className="h-4 w-4" />
            </a>
            <a href="#" className="p-2 bg-neutral-900 border border-neutral-800 hover:border-red-500 rounded text-neutral-400 hover:text-white transition-all">
              <Code className="h-4 w-4" />
            </a>
            <a href="#" className="p-2 bg-neutral-900 border border-neutral-800 hover:border-red-500 rounded text-neutral-400 hover:text-white transition-all">
              <Video className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
