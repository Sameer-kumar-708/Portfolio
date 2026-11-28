import React from "react";
import { motion as Motion } from "framer-motion";
import { PROJECTS, EASE_EDITORIAL } from "../data/portfolioData";
import { SectionHeader, FadeIn } from "./MotionPrimitives";

const ProjectLinks = ({ liveLink, codeLink, title }) => (
  <div className="flex flex-wrap items-center gap-3">
    {liveLink ? (
      <a
        href={liveLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View live demo of ${title}`}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f4f4f0] text-[#09090b] text-xs font-mono uppercase tracking-wider font-medium hover:bg-emerald-400 transition-colors duration-300"
      >
        <span>Live Demo</span>
        <span aria-hidden="true">↗</span>
      </a>
    ) : (
      <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/10 text-zinc-500 text-xs font-mono uppercase tracking-wider">
        In Development
      </span>
    )}

    <a
      href={codeLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View GitHub repository for ${title}`}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.02] text-[#f4f4f0] text-xs font-mono uppercase tracking-wider hover:border-emerald-400/60 hover:text-emerald-300 transition-colors duration-300"
    >
      <span>GitHub</span>
      <span aria-hidden="true">↗</span>
    </a>
  </div>
);

const Projects = () => {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const additionalProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/10"
    >
      <SectionHeader
        index="03"
        label="Selected Projects"
        title="Work that ships"
        italicWord="results"
        description="A curated selection of full-stack, real-time, and AI-powered applications built with modern web architectures."
      />

      {/* Featured Projects — Alternating Editorial Split Layout */}
      <div className="space-y-16 sm:space-y-24">
        {featuredProjects.map((project, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <FadeIn key={project.id} y={28}>
              <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Preview Image */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#111114] aspect-[16/10]"
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
                    <span className="absolute top-4 left-4 font-mono text-[11px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#09090b]/80 backdrop-blur-md border border-white/15 text-zinc-200">
                      {project.category}
                    </span>
                  </Motion.div>
                </div>

                {/* Details */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-xs text-emerald-400">
                      {project.index}
                    </span>
                    <span className="h-px w-6 bg-white/15" aria-hidden="true" />
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                      Featured
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl text-[#f4f4f0] mb-2 group-hover:text-emerald-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-zinc-300 mb-4">
                    {project.tagline}
                  </p>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-white/10 bg-[#111114] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ProjectLinks
                    liveLink={project.liveLink}
                    codeLink={project.codeLink}
                    title={project.title}
                  />
                </div>
              </article>
            </FadeIn>
          );
        })}
      </div>

      {/* Additional Projects — Clean 2-Column Archive */}
      {additionalProjects.length > 0 && (
        <div className="mt-20 sm:mt-28 pt-14 border-t border-white/10">
          <FadeIn>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 mb-8">
              More Selected Work
            </h3>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {additionalProjects.map((project, idx) => (
              <FadeIn key={project.id} delay={idx * 0.08}>
                <article className="group h-full flex flex-col rounded-2xl border border-white/10 bg-[#111114]/70 overflow-hidden hover:border-emerald-400/40 transition-colors duration-300">
                  <div className="aspect-[16/9] overflow-hidden bg-[#18181c] relative">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#09090b]/80 backdrop-blur-md border border-white/15 text-zinc-300">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <h4 className="font-serif text-2xl sm:text-3xl text-[#f4f4f0] group-hover:text-emerald-400 transition-colors">
                          {project.title}
                        </h4>
                        <span className="font-mono text-xs text-zinc-500">
                          {project.index}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.02] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <ProjectLinks
                        liveLink={project.liveLink}
                        codeLink={project.codeLink}
                        title={project.title}
                      />
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
