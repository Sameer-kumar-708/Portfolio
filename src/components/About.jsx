import React, { useRef } from "react";
import { motion as Motion, useScroll, useTransform } from "framer-motion";
import { ABOUT_DATA, SITE_META, EASE_EDITORIAL } from "../data/portfolioData";
import { SectionHeader, FadeIn } from "./MotionPrimitives";

const About = () => {
  const imageContainerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section id="about" className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto">
      <SectionHeader
        index="01"
        label="About Me"
        title="Crafting software with"
        italicWord="clarity"
        description="A closer look at my engineering background, product mindset, and what drives my work."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Editorial Portrait with subtle parallax */}
        <FadeIn className="lg:col-span-5" y={24}>
          <div
            ref={imageContainerRef}
            className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#111114] group"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <Motion.img
                style={{ y: imageY, scale: 1.05 }}
                src={SITE_META.profileImage}
                alt={`${SITE_META.name} portrait`}
                loading="lazy"
                className="w-full h-full object-cover grayscale-[25%] group-hover:grayscale-0 transition-all duration-700"
              />
            </div>

            <div className="p-5 border-t border-white/10 flex items-center justify-between bg-[#111114]/90">
              <div>
                <p className="text-sm font-medium text-[#f4f4f0]">
                  {SITE_META.name}
                </p>
                <p className="font-mono text-xs text-zinc-400">
                  {SITE_META.role}
                </p>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-emerald-400/30 text-emerald-400 bg-emerald-400/10">
                {SITE_META.brand}
              </span>
            </div>
          </div>
        </FadeIn>

        {/* Right: Narrative & Highlights */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <FadeIn delay={0.1}>
            <h3 className="font-serif text-3xl sm:text-4xl md:text-[2.65rem] leading-[1.15] text-[#f4f4f0] mb-8">
              {ABOUT_DATA.headline}
            </h3>
          </FadeIn>

          <div className="space-y-5 text-zinc-400 text-base sm:text-lg leading-relaxed mb-12">
            {ABOUT_DATA.paragraphs.map((paragraph, index) => (
              <FadeIn key={index} delay={0.15 + index * 0.08}>
                <p>{paragraph}</p>
              </FadeIn>
            ))}
          </div>

          {/* Key Highlights Grid */}
          <FadeIn delay={0.28}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-white/10">
              {ABOUT_DATA.highlights.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl border border-white/10 bg-[#111114]/70 hover:border-emerald-400/40 transition-colors duration-300"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-1.5">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-[#f4f4f0]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.35} className="mt-8">
            <Motion.a
              href={SITE_META.resumeUrl}
              download
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <span>Download Full Resume (PDF)</span>
              <span aria-hidden="true">→</span>
            </Motion.a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default About;
