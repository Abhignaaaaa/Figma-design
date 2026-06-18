import React from "react";
import { Hammer, Brain, ShieldAlert, Award } from "lucide-react";

export const Categories: React.FC = () => {
  const categories = [
    {
      title: "Play Makers",
      subtitle: "Ages 8-14",
      description: "Young builders crafting Lego, modular, or basic mechanical bots. Focused on logic, programming fundamentals, and modular assembly.",
      icon: Hammer,
      accentColor: "border-red-500/20 text-red-500 bg-red-950/10",
    },
    {
      title: "Innovators",
      subtitle: "Ages 14-18",
      description: "High school teams developing custom autonomous crawlers, line followers, and sensor-based obstacle-avoidance vehicles.",
      icon: Brain,
      accentColor: "border-cyan-500/20 text-cyan-500 bg-cyan-950/10",
    },
    {
      title: "Future Engineers",
      subtitle: "Ages 18-24",
      description: "College teams building combat bots, pneumatic flippers, and high-speed RC rovers using advanced CAD modeling and custom machining.",
      icon: ShieldAlert,
      accentColor: "border-yellow-500/20 text-yellow-500 bg-yellow-950/10",
    },
    {
      title: "League Leaders",
      subtitle: "Open / Pro",
      description: "Elite researchers, developers, and corporate teams constructing heavy-weight combat robots and AI-driven autonomous quadrupeds.",
      icon: Award,
      accentColor: "border-purple-500/20 text-purple-500 bg-purple-950/10",
    },
  ];

  return (
    <section className="bg-neutral-950 py-20 border-b border-neutral-900" id="categories">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <span className="text-xs font-mono text-red-500 uppercase tracking-widest font-bold">Divisions</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4 font-sans">
              ARENA CATEGORIES
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base">
              BotLeague accommodates competitors from all experience levels and age brackets, offering standardized guidelines for each specific weight and complexity class.
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="bg-neutral-900/20 border border-neutral-900 rounded-lg p-6 hover:border-neutral-800 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className={`w-10 h-10 rounded-md border flex items-center justify-center mb-6 ${cat.accentColor}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-white font-bold text-lg">{cat.title}</h3>
                  <span className="text-xs font-mono text-neutral-500 font-semibold uppercase block mb-4">
                    {cat.subtitle}
                  </span>
                  <p className="text-neutral-400 text-sm leading-relaxed">{cat.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
