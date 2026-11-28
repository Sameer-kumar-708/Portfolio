import React from "react";
import { PROCESS_STEPS } from "../data/portfolioData";
import { SectionHeader, FadeIn } from "./MotionPrimitives";

const Process = () => {
  return (
    <section
      id="process"
      className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/10"
    >
      <SectionHeader
        index="05"
        label="How I Work"
        title="From concept to"
        italicWord="production"
        description="A structured, iterative engineering workflow focused on clarity, reliability, and measurable quality."
      />

      <div className="divide-y divide-white/10 border-y border-white/10">
        {PROCESS_STEPS.map((step, idx) => (
          <FadeIn key={step.number} delay={idx * 0.05} y={14}>
            <div className="group py-7 sm:py-9 px-2 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline hover:bg-white/[0.02] transition-colors duration-300">
              <div className="md:col-span-2 flex items-center gap-3">
                <span className="font-mono text-xs text-emerald-400">
                  STEP {step.number}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#f4f4f0] group-hover:text-emerald-400 transition-colors duration-300">
                  {step.title}
                </h3>
              </div>

              <div className="md:col-span-6">
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default Process;

