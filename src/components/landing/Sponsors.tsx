import React from "react";
import { Cpu, ShieldCheck, Box, Workflow, Atom } from "lucide-react";

export const Sponsors: React.FC = () => {
  const sponsorsList = [
    { name: "TURING CHIPS", icon: Cpu },
    { name: "CYBER STEEL", icon: ShieldCheck },
    { name: "NEO HEAVY IND", icon: Box },
    { name: "QUANTUM CODE", icon: Workflow },
    { name: "APEX ATOMICS", icon: Atom },
  ];

  return (
    <section className="bg-neutral-950 py-16 border-b border-neutral-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h3 className="text-center text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest mb-10">
          Official Partners & Arena Sponsors
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center">
          {sponsorsList.map((partner, idx) => {
            const Icon = partner.icon;
            return (
              <div
                key={idx}
                className="flex items-center justify-center gap-2 px-6 py-4 rounded border border-neutral-900 bg-neutral-900/10 text-neutral-500 hover:text-neutral-300 hover:border-neutral-800 transition-all duration-300 select-none"
              >
                <Icon className="h-5 w-5 opacity-70" />
                <span className="font-mono text-xs font-black tracking-widest uppercase">{partner.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
