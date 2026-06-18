import React from "react";
import { Zap, Activity, Compass, Target, Flame } from "lucide-react";

export const Disciplines: React.FC = () => {
  const disciplines = [
    {
      name: "Robo Race",
      desc: "Speed and agility are tested as bots navigate multi-terrain obstacle tracks under strict time constraints.",
      icon: Zap,
      accent: "text-orange-500 border-orange-500/20 bg-orange-950/10",
    },
    {
      name: "Line Follower",
      desc: "High-precision autonomous navigation. Bots must traverse complex, high-contrast paths with curves and loops.",
      icon: Activity,
      accent: "text-cyan-500 border-cyan-500/20 bg-cyan-950/10",
    },
    {
      name: "RC Racing",
      desc: "Intense manual racing where pilot reflexes determine victory. High-speed dirt or tarmac track courses.",
      icon: Compass,
      accent: "text-yellow-500 border-yellow-500/20 bg-yellow-950/10",
    },
    {
      name: "Robo Hockey",
      desc: "Strategic multi-robot team gameplay. Bots must control and shoot pucks into goals in coordinated matches.",
      icon: Target,
      accent: "text-green-500 border-green-500/20 bg-green-950/10",
    },
    {
      name: "Robo War",
      desc: "Heavyweight combat duels. Pneumatic flippers, spinning weapons, and titanium armour clash in an enclosed bulletproof arena.",
      icon: Flame,
      accent: "text-red-500 border-red-500/20 bg-red-950/10",
    },
  ];

  return (
    <section className="bg-neutral-950 py-20 border-b border-neutral-900" id="disciplines">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-red-500 uppercase tracking-widest font-bold">Disciplines</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4 font-sans">
            COMPETITION DISCIPLINES
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Participate in different robotics challenges. Each discipline requires specific mechanical, electrical, and programming competencies.
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {disciplines.map((disp, idx) => {
            const Icon = disp.icon;
            return (
              <div
                key={idx}
                className="bg-neutral-900/40 border border-neutral-900 rounded-lg p-5 flex flex-col justify-between hover:border-neutral-800 transition-all duration-300"
              >
                <div>
                  <div className={`w-10 h-10 rounded-md border flex items-center justify-center mb-6 ${disp.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-white font-bold text-base mb-2">{disp.name}</h3>
                  <p className="text-neutral-400 text-xs leading-relaxed">{disp.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
