"use client";

import React, { useState } from "react";
import { LeaderboardEntry } from "@/types";
import { Trophy, Medal, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const initialLeaderboard: LeaderboardEntry[] = [
  { rank: 1, teamName: "HawkEye", robotName: "Eagle-Eye X1", score: 1820, winRate: "88%", category: "Future Engineers" },
  { rank: 2, teamName: "CyberTron", robotName: "Megatron v2", score: 1750, winRate: "84%", category: "League Leaders" },
  { rank: 3, teamName: "Titan Robotics", robotName: "Atlas Prime", score: 1690, winRate: "82%", category: "Future Engineers" },
  { rank: 4, teamName: "Pixel Builders", robotName: "Ray Tracer", score: 1580, winRate: "78%", category: "Innovators" },
  { rank: 5, teamName: "Spark Labs", robotName: "Lightning v4", score: 1490, winRate: "75%", category: "Play Makers" },
  { rank: 6, teamName: "Shadow Tech", robotName: "Specter", score: 1420, winRate: "72%", category: "League Leaders" },
  { rank: 7, teamName: "Apex Motors", robotName: "Drift King", score: 1390, winRate: "70%", category: "Innovators" },
];

export const Leaderboard: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  
  const filters = ["All", "Play Makers", "Innovators", "Future Engineers", "League Leaders"];

  const filteredLeaderboard = selectedFilter === "All"
    ? initialLeaderboard
    : initialLeaderboard.filter(entry => entry.category === selectedFilter);

  return (
    <section className="bg-neutral-950 py-20 border-b border-neutral-900" id="leaderboard">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Text Content */}
          <div className="lg:col-span-4 space-y-6 flex flex-col justify-center">
            <div>
              <span className="text-xs font-mono text-red-500 uppercase tracking-widest font-bold">Hall of Fame</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4 font-sans">
                LEAGUE STANDINGS
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                National standings are calculated based on tournament weight, round performance, and match efficiency under Elo rating standards. 
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 bg-neutral-900/40 p-4 border border-neutral-900 rounded-lg">
                <div className="p-2 bg-yellow-500/10 text-yellow-500 rounded border border-yellow-500/20">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-white text-sm font-bold">National Seeding</h4>
                  <p className="text-neutral-500 text-xs">Top 8 teams secure automatic entry into the National Championship.</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-neutral-900/40 p-4 border border-neutral-900 rounded-lg">
                <div className="p-2 bg-cyan-500/10 text-cyan-500 rounded border border-cyan-500/20">
                  <Star className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-white text-sm font-bold">Points Scaling</h4>
                  <p className="text-neutral-500 text-xs">Wins scale dynamically with the opponent's ranking weight.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Table Leaderboard */}
          <div className="lg:col-span-8 bg-neutral-900/30 border border-neutral-900 rounded-xl p-6 backdrop-blur-md">
            {/* Category Filter Chips */}
            <div className="flex flex-wrap gap-2 mb-6">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={cn(
                    "px-3 py-1 text-xs font-semibold rounded border transition-all cursor-pointer",
                    selectedFilter === filter
                      ? "text-red-500 border-red-900/50 bg-red-950/20"
                      : "text-neutral-500 border-neutral-900 bg-neutral-950/40 hover:text-white"
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-neutral-400">
                <thead className="bg-neutral-950/40 text-neutral-500 text-xs uppercase tracking-wider font-mono border-b border-neutral-900">
                  <tr>
                    <th className="py-3 px-4 rounded-l-md text-center">Rank</th>
                    <th className="py-3 px-4">Team</th>
                    <th className="py-3 px-4">Robot</th>
                    <th className="py-3 px-4 hidden sm:table-cell">Division</th>
                    <th className="py-3 px-4 text-right">Elo Score</th>
                    <th className="py-3 px-4 text-right rounded-r-md">Win Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-900">
                  {filteredLeaderboard.map((entry) => {
                    const isPodium = entry.rank <= 3;
                    return (
                      <tr
                        key={entry.rank}
                        className={cn(
                          "transition-colors hover:bg-neutral-900/20",
                          isPodium ? "text-white" : ""
                        )}
                      >
                        <td className="py-4 px-4 text-center">
                          {entry.rank === 1 ? (
                            <div className="flex justify-center"><Trophy className="h-5 w-5 text-yellow-500" /></div>
                          ) : entry.rank === 2 ? (
                            <div className="flex justify-center"><Medal className="h-5 w-5 text-neutral-400" /></div>
                          ) : entry.rank === 3 ? (
                            <div className="flex justify-center"><Medal className="h-5 w-5 text-amber-600" /></div>
                          ) : (
                            <span className="font-mono text-xs text-neutral-500 font-bold">{entry.rank}</span>
                          )}
                        </td>
                        <td className="py-4 px-4 font-bold">{entry.teamName}</td>
                        <td className="py-4 px-4 text-neutral-300 font-mono text-xs">{entry.robotName}</td>
                        <td className="py-4 px-4 hidden sm:table-cell">
                          <span className="text-xs px-2 py-0.5 rounded-full bg-neutral-900 border border-neutral-800">
                            {entry.category}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right font-mono font-bold text-cyan-400">{entry.score}</td>
                        <td className="py-4 px-4 text-right font-mono text-green-400 font-bold">{entry.winRate}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
