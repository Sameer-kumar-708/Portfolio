import React from "react";
import { motion as Motion } from "framer-motion";
import { SITE_META, SOCIAL_LINKS, EASE_EDITORIAL } from "../data/portfolioData";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 sm:pt-36 sm:pb-14 overflow-hidden bg-editorial-grid"
    >
      {/* Subtle ambient emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-emerald-500/[0.07] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full bg-zinc-400/[0.04] blur-[120px]"
      />

      <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 my-auto relative z-10">
        {/* Top Meta Bar */}
        <Motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="flex flex-wrap items-center justify-between gap-4 mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-300">
              {SITE_META.availability}
            </span>
          </div>

          <span className="font-mono text-xs text-zinc-500 hidden sm:inline">
            {SITE_META.role}
          </span>
        </Motion.div>

        {/* Main Editorial Headline */}
        <div className="max-w-5xl">
          <Motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
            className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-emerald-400 mb-5"
          >
            Hello, I&apos;m {SITE_META.name}
          </Motion.p>

          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[6.25rem] leading-[0.96] tracking-tight text-[#f4f4f0] mb-8">
            <span className="block overflow-hidden">
              <Motion.span
                className="block"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.75, delay: 0.14, ease: EASE_EDITORIAL }}
              >
                Building{" "}
                <span className="italic text-emerald-400 font-normal">
                  scalable
                </span>{" "}
                web
              </Motion.span>
            </span>
            <span className="block overflow-hidden">
              <Motion.span
                className="block"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.75, delay: 0.24, ease: EASE_EDITORIAL }}
              >
                products &amp; intelligent
              </Motion.span>
            </span>
            <span className="block overflow-hidden">
              <Motion.span
                className="block"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.75, delay: 0.34, ease: EASE_EDITORIAL }}
              >
                user experiences.
              </Motion.span>
            </span>
          </h1>
        </div>

        {/* Lower Split: Intro + CTAs */}
        <div className="mt-10 sm:mt-14 pt-8 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <Motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: EASE_EDITORIAL }}
            className="lg:col-span-6 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl"
          >
            Full-stack developer with 9 months of professional experience
            integrating Generative AI into web applications—building RAG
            pipelines, semantic search, and high-performance Next.js &amp;
            Node.js products.
          </Motion.p>

          <Motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.52, ease: EASE_EDITORIAL }}
            className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#f4f4f0] text-[#09090b] font-medium text-sm hover:bg-emerald-400 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span>Explore My Work</span>
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/15 bg-white/[0.03] text-[#f4f4f0] font-medium text-sm hover:border-emerald-400/60 hover:bg-white/[0.06] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span>Let&apos;s Connect</span>
            </a>
          </Motion.div>
        </div>
      </div>

      {/* Bottom Bar: Socials & Scroll Prompt */}
      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.65 }}
        className="max-w-7xl w-full mx-auto px-5 sm:px-8 pt-10 flex items-center justify-between text-xs font-mono text-zinc-500 relative z-10"
      >
        <div className="flex items-center gap-5">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f4f4f0] transition-colors"
            >
              {link.name} ↗
            </a>
          ))}
        </div>

        <a
          href="#about"
          className="hidden sm:inline-flex items-center gap-2 hover:text-emerald-400 transition-colors"
        >
          <span>Scroll to explore</span>
          <Motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            ↓
          </Motion.span>
        </a>
      </Motion.div>
    </section>
  );
};

export default Hero;
