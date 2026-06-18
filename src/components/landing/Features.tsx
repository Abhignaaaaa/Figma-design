import React from "react";
import { Calendar, ShieldAlert, Cpu, TrendingUp } from "lucide-react";

export const Features: React.FC = () => {
  const features = [
    {
      title: "Structured Events",
      description: "Standardized national rulebooks, transparent brackets, and age-specific tiers that ensure fair, highly competitive match-making for all.",
      icon: Calendar,
      borderColor: "hover:border-red-500/50",
      iconColor: "text-red-500",
    },
    {
      title: "Digital Identity",
      description: "Every registered robot receives a digital identity card containing tech specs, build logs, and tournament histories linked to an official RFID profile.",
      icon: Cpu,
      borderColor: "hover:border-cyan-500/50",
      iconColor: "text-cyan-500",
    },
    {
      title: "National Ranking",
      description: "A centralized leaderboard tracking Elo ratings across all tiers. Ascend the ranks to secure official state seeding and national titles.",
      icon: TrendingUp,
      borderColor: "hover:border-yellow-500/50",
      iconColor: "text-yellow-500",
    },
    {
      title: "Career Pathway",
      description: "Bridge the gap between competitive engineering and industry. Get noticed by high-tech corporate recruiters and robotics labs.",
      icon: ShieldAlert,
      borderColor: "hover:border-purple-500/50",
      iconColor: "text-purple-500",
    },
  ];

  return (
    <section className="bg-neutral-950 py-20 border-b border-neutral-900" id="features">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-red-500 uppercase tracking-widest font-bold">Why Join Us</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4 font-sans">
            WHAT IS BOTLEAGUE?
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            BotLeague is not just a competition platform—it is the unified infrastructure for robotics and autonomous combat development in India.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className={`relative group bg-neutral-900/40 p-6 rounded-lg border border-neutral-900 backdrop-blur transition-all duration-300 ${feature.borderColor}`}
              >
                {/* Hover overlay border glow */}
                <div className="absolute inset-0 border border-transparent rounded-lg group-hover:scale-105 transition-transform duration-300 -z-10 pointer-events-none" />

                <div className="flex flex-col h-full justify-between">
                  <div>
                    <div className={`w-12 h-12 rounded border border-neutral-800 bg-neutral-950 flex items-center justify-center mb-6 ${feature.iconColor}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-white font-bold text-lg mb-3 tracking-wide">{feature.title}</h3>
                    <p className="text-neutral-400 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
