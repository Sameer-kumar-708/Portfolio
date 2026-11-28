import React from "react";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import { SectionHeader, FadeIn } from "./MotionPrimitives";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/10"
    >
      <SectionHeader
        index="04"
        label="Technical Skills"
        title="Tools &amp; technologies"
        italicWord="mastered"
        description="Organized across the full stack—from responsive interfaces and real-time APIs to databases and Generative AI."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((category, idx) => (
          <FadeIn key={category.index} delay={idx * 0.06}>
            <div className="group h-full rounded-2xl border border-white/10 bg-[#111114]/70 p-6 sm:p-8 hover:border-emerald-400/40 hover:bg-[#111114] transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs text-emerald-400">
                    {category.index}
                  </span>
                  <span className="h-px flex-1 mx-4 bg-white/10 group-hover:bg-emerald-400/30 transition-colors" />
                </div>

                <h3 className="font-serif text-2xl sm:text-[1.65rem] text-[#f4f4f0] mb-2">
                  {category.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {category.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg border border-white/10 bg-[#09090b]/70 text-zinc-300 group-hover:border-white/20 hover:!border-emerald-400/60 hover:text-emerald-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default Skills;
