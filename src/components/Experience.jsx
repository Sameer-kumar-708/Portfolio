import React from "react";
import { EXPERIENCES, EDUCATION, CERTIFICATIONS } from "../data/portfolioData";
import { SectionHeader, FadeIn } from "./MotionPrimitives";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/10"
    >
      <SectionHeader
        index="02"
        label="Experience & Education"
        title="Where I've"
        italicWord="contributed"
        description="Building production recruitment platforms, optimizing Core Web Vitals, and advancing my computer science education."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Work Experience */}
        <div className="lg:col-span-7">
          <FadeIn>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 mb-8">
              Work Experience
            </h3>
          </FadeIn>

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <FadeIn key={idx} delay={0.1}>
                <article className="group relative rounded-2xl border border-white/10 bg-[#111114]/80 p-6 sm:p-8 hover:border-emerald-400/40 transition-colors duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl border border-white/10 bg-[#18181c] flex items-center justify-center shrink-0">
                        <span className="font-serif text-xl text-emerald-400">
                          EF
                        </span>
                      </div>
                      <div>
                        <h4 className="text-xl sm:text-2xl font-serif text-[#f4f4f0] tracking-tight">
                          {exp.role}
                        </h4>
                        <p className="text-sm text-emerald-400 font-medium">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1">
                      <span className="font-mono text-xs text-zinc-300">
                        {exp.period}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
                    {exp.summary}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {exp.contributions.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-zinc-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-5 border-t border-white/10">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.02] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="lg:col-span-5 space-y-10">
          <div>
            <FadeIn>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 mb-8">
                Education
              </h3>
            </FadeIn>

            <div className="space-y-5">
              {EDUCATION.map((edu, idx) => (
                <FadeIn key={idx} delay={0.15 + idx * 0.06}>
                  <article className="rounded-2xl border border-white/10 bg-[#111114]/60 p-6 hover:border-white/25 transition-colors duration-300">
                    <span className="font-mono text-xs text-emerald-400 block mb-2.5">
                      {edu.period}
                    </span>
                    <h4 className="font-serif text-2xl text-[#f4f4f0] mb-1">
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-zinc-300 font-medium mb-3">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {edu.summary}
                    </p>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>

          <div>
            <FadeIn delay={0.25}>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 mb-5">
                Certifications
              </h3>
            </FadeIn>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <FadeIn key={idx} delay={0.3 + idx * 0.05}>
                  <div className="rounded-xl border border-white/10 bg-[#111114]/40 p-5 hover:border-emerald-400/30 transition-colors">
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <h4 className="text-sm font-medium text-[#f4f4f0]">
                        {cert.title}
                      </h4>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 shrink-0">
                        {cert.issuer}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-zinc-400 leading-relaxed">
                      {cert.topics}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
