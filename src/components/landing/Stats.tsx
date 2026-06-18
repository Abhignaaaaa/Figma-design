import React from "react";
import { Users, Swords, Trophy, MapPin } from "lucide-react";

export const Stats: React.FC = () => {
  const statsList = [
    {
      label: "Registered Teams",
      value: "1,850+",
      icon: Users,
      color: "text-red-500",
      bg: "bg-red-500/5",
      border: "border-red-900/30",
    },
    {
      label: "Combats Executed",
      value: "14,200+",
      icon: Swords,
      color: "text-cyan-500",
      bg: "bg-cyan-500/5",
      border: "border-cyan-900/30",
    },
    {
      label: "Prize Pools Won",
      value: "₹35,00,000+",
      icon: Trophy,
      color: "text-yellow-500",
      bg: "bg-yellow-500/5",
      border: "border-yellow-900/30",
    },
    {
      label: "State Hubs",
      value: "28 Cities",
      icon: MapPin,
      color: "text-purple-500",
      bg: "bg-purple-500/5",
      border: "border-purple-900/30",
    },
  ];

  return (
    <section className="bg-neutral-950 py-12 border-b border-neutral-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {statsList.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className={`flex flex-col p-6 rounded-lg border ${stat.border} ${stat.bg} backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-neutral-700`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-neutral-500 text-xs font-bold uppercase tracking-wider">
                    {stat.label}
                  </span>
                  <div className={`p-2 rounded ${stat.color} bg-neutral-900 border border-neutral-800`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white tracking-tight font-mono">
                  {stat.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
