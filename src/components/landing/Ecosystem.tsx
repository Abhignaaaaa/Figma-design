"use client";

import React, { useState } from "react";
import { Sparkles, Trophy, Users, HeartHandshake } from "lucide-react";

export const Ecosystem: React.FC = () => {
  const [emails, setEmails] = useState({
    league: "",
    volunteer: "",
    community: "",
  });

  const [submitted, setSubmitted] = useState({
    league: false,
    volunteer: false,
    community: false,
  });

  const handleRegister = (e: React.FormEvent, type: "league" | "volunteer" | "community") => {
    e.preventDefault();
    if (!emails[type]) return;
    setSubmitted(prev => ({ ...prev, [type]: true }));
  };

  const handleEmailChange = (val: string, type: "league" | "volunteer" | "community") => {
    setEmails(prev => ({ ...prev, [type]: val }));
  };

  return (
    <section className="bg-neutral-950 py-20 border-b border-neutral-900" id="ecosystem">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-red-500 uppercase tracking-widest font-bold">Network</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4 font-sans">
            JOIN THE ECOSYSTEM
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Be a part of India's fast-growing engineering community. Choose your pathway and register today.
          </p>
        </div>

        {/* Form cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Become a League */}
          <div className="bg-neutral-900/40 border border-neutral-900 rounded-lg p-6 flex flex-col justify-between hover:border-neutral-800 transition-all duration-300">
            <div>
              <div className="w-12 h-12 rounded border border-red-900/30 bg-red-950/20 text-red-500 flex items-center justify-center mb-6">
                <Trophy className="h-6 w-6" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Become a League Hub</h3>
              <p className="text-neutral-400 text-sm mb-6 leading-relaxed">
                Establish an official BotLeague Hub in your city or college. Host regional trials, manage local brackets, and get official support.
              </p>
            </div>
            {submitted.league ? (
              <div className="bg-red-950/20 border border-red-900/50 text-red-400 text-xs p-4 rounded text-center font-semibold">
                Application Received! We will email you.
              </div>
            ) : (
              <form onSubmit={(e) => handleRegister(e, "league")} className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter email address..."
                  value={emails.league}
                  onChange={(e) => handleEmailChange(e.target.value, "league")}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-2.5 rounded uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Sign Up
                </button>
              </form>
            )}
          </div>

          {/* Card 2: Volunteer */}
          <div className="bg-neutral-900/40 border border-neutral-900 rounded-lg p-6 flex flex-col justify-between hover:border-neutral-800 transition-all duration-300">
            <div>
              <div className="w-12 h-12 rounded border border-cyan-900/30 bg-cyan-950/20 text-cyan-500 flex items-center justify-center mb-6">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Volunteer Crew</h3>
              <p className="text-neutral-400 text-sm mb-6 leading-relaxed">
                Help marshal combat duels, run technical inspections, calibrate arenas, or manage live broadcast operations during local matches.
              </p>
            </div>
            {submitted.volunteer ? (
              <div className="bg-cyan-950/20 border border-cyan-900/50 text-cyan-400 text-xs p-4 rounded text-center font-semibold">
                Thanks! We will contact you soon.
              </div>
            ) : (
              <form onSubmit={(e) => handleRegister(e, "volunteer")} className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter email address..."
                  value={emails.volunteer}
                  onChange={(e) => handleEmailChange(e.target.value, "volunteer")}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-cyan-600 hover:bg-cyan-700 text-black font-bold text-xs py-2.5 rounded uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Sign Up
                </button>
              </form>
            )}
          </div>

          {/* Card 3: Community Member */}
          <div className="bg-neutral-900/40 border border-neutral-900 rounded-lg p-6 flex flex-col justify-between hover:border-neutral-800 transition-all duration-300">
            <div>
              <div className="w-12 h-12 rounded border border-purple-900/30 bg-purple-950/20 text-purple-500 flex items-center justify-center mb-6">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Community Member</h3>
              <p className="text-neutral-400 text-sm mb-6 leading-relaxed">
                Connect on Discord with developers, trade/buy hardware parts, share firmware code, and engage in open discussions with makers nationwide.
              </p>
            </div>
            {submitted.community ? (
              <div className="bg-purple-950/20 border border-purple-900/50 text-purple-400 text-xs p-4 rounded text-center font-semibold">
                Welcome! Check your inbox for Discord invite.
              </div>
            ) : (
              <form onSubmit={(e) => handleRegister(e, "community")} className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter email address..."
                  value={emails.community}
                  onChange={(e) => handleEmailChange(e.target.value, "community")}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs py-2.5 rounded uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Sign Up
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
