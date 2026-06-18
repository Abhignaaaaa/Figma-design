"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageSquareCode, Award } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-neutral-950 py-24 sm:py-32 border-b border-neutral-900">
      {/* Background neon ambient glows */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-72 w-72 translate-x-1/2 translate-y-1/2 rounded-full bg-cyan-600/10 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-900/60 bg-red-950/20 text-red-500 text-xs font-semibold uppercase tracking-widest">
              <Award className="h-4 w-4" /> Season 2026 Registration Open
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight font-sans">
              INDIA'S ULTIMATE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500">
                ROBOTICS ARENA
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto lg:mx-0">
              Benchmark your skills on India's official robotics rankings. Compete with confidence under standardized rulebooks, face top-tier bots, and secure your place on the leaderboard.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <a
                href="#ecosystem"
                className="group relative inline-flex items-center justify-center gap-2 rounded bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-red-700 hover:shadow-[0_0_15px_rgba(220,38,38,0.5)] cursor-pointer"
              >
                Register Now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link
                href="/assistant"
                className="inline-flex items-center justify-center gap-2 rounded border border-neutral-800 bg-neutral-900/60 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-neutral-800 hover:border-neutral-700 transition-all"
              >
                <MessageSquareCode className="h-4 w-4 text-cyan-400" />
                Ask Opura AI Assistant
              </Link>
            </div>
          </div>

          {/* Futuristic Visual Graphic */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-square rounded-2xl border border-neutral-800/80 bg-neutral-900/40 p-6 backdrop-blur-xl shadow-2xl">
              {/* Decorative cyber grid */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#222_1px,transparent_1px),linear-gradient(to_bottom,#222_1px,transparent_1px)] bg-[size:24px_24px] opacity-15 rounded-2xl" />
              
              {/* Inner container */}
              <div className="relative h-full w-full border border-neutral-800 bg-neutral-950/80 rounded-xl overflow-hidden p-6 flex flex-col justify-between">
                {/* Cyber corner marks */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-red-500" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-red-500" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-500" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-500" />

                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] text-red-500 font-mono uppercase tracking-widest">System Status</span>
                    <h3 className="text-white font-bold text-lg tracking-wider">ARENA CORE v4.1</h3>
                  </div>
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
                  </span>
                </div>

                {/* Animated graphic representation */}
                <div className="my-6 space-y-4">
                  <div className="h-1 bg-neutral-900 w-full rounded overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-red-500 to-cyan-500 w-[78%] rounded animate-pulse" />
                  </div>
                  <div className="flex justify-between text-[11px] font-mono text-neutral-500">
                    <span>SECTOR CALIBRATION</span>
                    <span>78% RUNNING</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-neutral-900/80 border border-neutral-800 p-2 rounded text-center">
                      <div className="text-red-500 text-xs font-mono font-bold">120+</div>
                      <div className="text-[9px] text-neutral-500 font-semibold uppercase">Bots Reg</div>
                    </div>
                    <div className="bg-neutral-900/80 border border-neutral-800 p-2 rounded text-center">
                      <div className="text-cyan-500 text-xs font-mono font-bold">450+</div>
                      <div className="text-[9px] text-neutral-500 font-semibold uppercase">Duels</div>
                    </div>
                    <div className="bg-neutral-900/80 border border-neutral-800 p-2 rounded text-center">
                      <div className="text-yellow-500 text-xs font-mono font-bold">₹10L+</div>
                      <div className="text-[9px] text-neutral-500 font-semibold uppercase">Prizes</div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-neutral-900 pt-4 flex items-center justify-between text-xs text-neutral-400">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                    <span>Live Stream Broadcast</span>
                  </div>
                  <span className="font-mono text-red-500 text-[10px]">1080p 60fps</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
