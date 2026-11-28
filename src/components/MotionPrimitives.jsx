import React from "react";
import { motion as Motion, useScroll, useSpring } from "framer-motion";
import { EASE_EDITORIAL } from "../data/portfolioData";

/**
 * Top hairline reading progress indicator.
 */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <Motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-emerald-400 origin-left z-[60] pointer-events-none"
      style={{ scaleX }}
    />
  );
};

/**
 * Masked line-by-line text reveal inspired by editorial portfolios.
 */
export const TextReveal = ({ children, delay = 0, className = "" }) => {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <Motion.span
        className="block"
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: 0.7,
          delay,
          ease: EASE_EDITORIAL,
        }}
      >
        {children}
      </Motion.span>
    </span>
  );
};

/**
 * Subtle fade + upward settle for blocks and cards.
 */
export const FadeIn = ({
  children,
  delay = 0,
  duration = 0.6,
  y = 20,
  className = "",
}) => {
  return (
    <Motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: EASE_EDITORIAL }}
    >
      {children}
    </Motion.div>
  );
};

/**
 * Consistent editorial section header with index number, serif title, and optional subtitle.
 */
export const SectionHeader = ({ index, label, title, italicWord, description }) => {
  return (
    <div className="mb-14 md:mb-20 border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
      <div>
        <FadeIn y={10} duration={0.45}>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs tracking-widest text-emerald-400">
              {index}
            </span>
            <span className="h-px w-8 bg-white/20" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              {label}
            </span>
          </div>
        </FadeIn>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#f4f4f0] leading-[1.05]">
          <TextReveal>
            {title}{" "}
            {italicWord && (
              <span className="italic text-emerald-400 font-normal">
                {italicWord}
              </span>
            )}
          </TextReveal>
        </h2>
      </div>

      {description && (
        <FadeIn delay={0.15} className="max-w-md">
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            {description}
          </p>
        </FadeIn>
      )}
    </div>
  );
};
