import React from "react";
import { MARQUEE_ITEMS } from "../data/portfolioData";

const Marquee = () => {
  return (
    <section
      aria-label="Core technologies"
      className="border-y border-white/10 bg-[#111114]/70 py-4 overflow-hidden select-none"
    >
      <div className="animate-marquee items-center">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
          <div key={index} className="flex items-center shrink-0">
            <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-zinc-300 px-6 sm:px-8">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-emerald-400/70"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Marquee;

